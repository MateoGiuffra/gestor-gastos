import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { UserRepository } from "../domain/UserRepository";
import { User } from "../domain/User";
import {
  EmailAlreadyExistsException,
  UsernameAlreadyTakenException,
  InvalidCredentialsException,
  AccountLockedException,
} from "../domain/exceptions/DomainExceptions";
import { AccountService } from "./AccountService";

const JWT_EXPIRATION = "24h";

export interface AuthResult {
  user: User;
  token: string;
}

export class AuthService {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly accountService: AccountService
  ) {}

  async register(data: {
    email: string;
    username: string;
    password: string;
  }): Promise<AuthResult> {
    const existingEmail = await this.userRepository.findByEmail(data.email);
    if (existingEmail) {
      throw new EmailAlreadyExistsException(data.email);
    }

    const existingUsername = await this.userRepository.findByUsername(data.username);
    if (existingUsername) {
      throw new UsernameAlreadyTakenException(data.username);
    }

    const passwordHash = await bcrypt.hash(data.password, 12);

    const user = await this.userRepository.create({
      email: data.email,
      username: data.username,
      passwordHash,
      failedAttempts: 0,
      lockedUntil: null,
    });

    await this.accountService.createDefaultAccount(user.id);

    const token = this.generateToken(user);

    return { user, token };
  }

  async login(data: { email: string; password: string }): Promise<AuthResult> {
    const user = await this.userRepository.findByEmail(data.email);
    if (!user) {
      throw new InvalidCredentialsException();
    }

    if (user.isLocked()) {
      throw new AccountLockedException();
    }

    const isPasswordValid = await bcrypt.compare(data.password, user.passwordHash);

    if (!isPasswordValid) {
      const updatedUser = user.recordFailedAttempt();
      await this.userRepository.update(updatedUser);
      throw new InvalidCredentialsException();
    }

    const authenticatedUser = user.recordSuccessfulLogin();
    await this.userRepository.update(authenticatedUser);

    const token = this.generateToken(authenticatedUser);

    return { user: authenticatedUser, token };
  }

  private generateToken(user: User): string {
    return jwt.sign(
      { userId: user.id, email: user.email },
      process.env.JWT_SECRET!,
      { expiresIn: JWT_EXPIRATION }
    );
  }
}
