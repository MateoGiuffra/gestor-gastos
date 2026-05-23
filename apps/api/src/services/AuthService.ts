import bcrypt from "bcryptjs";
import { UserRepository } from "../domain/UserRepository";
import { User } from "../domain/User";
import {
  EmailAlreadyExistsException,
  UsernameAlreadyTakenException,
  InvalidCredentialsException,
  AccountLockedException,
} from "../domain/exceptions/DomainExceptions";
import { AccountService } from "./AccountService";

export class AuthService {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly accountService: AccountService
  ) {}

  /**
   * Registers a new user.
   * @throws EmailAlreadyExistsException or UsernameAlreadyTakenException
   */
  async register(data: {
    email: string;
    username: string;
    password: string;
  }): Promise<User> {
    const existingEmail = await this.userRepository.findByEmail(data.email);
    if (existingEmail) {
      throw new EmailAlreadyExistsException(data.email);
    }

    const existingUsername = await this.userRepository.findByUsername(
      data.username
    );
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

    // Automatically create a default "Principal" account for the new user
    await this.accountService.createDefaultAccount(user.id);

    return user;
  }

  /**
   * Authenticates a user.
   * Implements account lockout after 5 failed attempts.
   * @throws InvalidCredentialsException or AccountLockedException
   */
  async login(data: { email: string; password: string }): Promise<User> {
    const user = await this.userRepository.findByEmail(data.email);
    if (!user) {
      throw new InvalidCredentialsException();
    }

    if (user.isLocked()) {
      throw new AccountLockedException();
    }

    const isPasswordValid = await bcrypt.compare(
      data.password,
      user.passwordHash
    );

    if (!isPasswordValid) {
      const failedAttempts = user.failedAttempts + 1;
      let lockedUntil = user.lockedUntil;

      if (failedAttempts >= 5) {
        lockedUntil = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes lockout
      }

      // Update failed attempts in DB
      const updatedUser = new User({
        id: user.id,
        email: user.email,
        username: user.username,
        passwordHash: user.passwordHash,
        failedAttempts,
        lockedUntil,
        createdAt: user.createdAt,
        updatedAt: new Date(),
      });

      await this.userRepository.update(updatedUser);
      throw new InvalidCredentialsException();
    }

    // On successful login, reset failed attempts
    const authenticatedUser = new User({
      id: user.id,
      email: user.email,
      username: user.username,
      passwordHash: user.passwordHash,
      failedAttempts: 0,
      lockedUntil: null,
      createdAt: user.createdAt,
      updatedAt: new Date(),
    });

    await this.userRepository.update(authenticatedUser);

    return authenticatedUser;
  }
}
