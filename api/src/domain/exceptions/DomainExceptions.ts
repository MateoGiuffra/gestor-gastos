import {
  NotFoundException,
  ConflictException,
  ForbiddenException,
} from "./HttpExceptions";
import { ERROR_CODES } from "../../constants/errorCodes";

export class UserNotFoundException extends NotFoundException {
  constructor(identifier?: string) {
    super(
      identifier
        ? `User with identifier '${identifier}' not found`
        : "User not found",
      ERROR_CODES.USER_NOT_FOUND
    );
  }
}

export class EmailAlreadyExistsException extends ConflictException {
  constructor(email: string) {
    super(`Email '${email}' is already registered`, ERROR_CODES.EMAIL_ALREADY_EXISTS);
  }
}

export class UsernameAlreadyTakenException extends ConflictException {
  constructor(username: string) {
    super(`Username '${username}' is already taken`, ERROR_CODES.USERNAME_ALREADY_TAKEN);
  }
}

export class InvalidCredentialsException extends ConflictException {
  constructor() {
    super("Invalid email or password", ERROR_CODES.INVALID_CREDENTIALS);
  }
}

export class AccountLockedException extends ForbiddenException {
  constructor() {
    super(
      "Account is temporarily locked due to multiple failed attempts. Please try again later.",
      ERROR_CODES.ACCOUNT_LOCKED
    );
  }
}

export class CategoryAlreadyExistsException extends ConflictException {
  constructor(name: string) {
    super(`Category '${name}' already exists`, ERROR_CODES.CATEGORY_ALREADY_EXISTS);
  }
}

export class AccountNotFoundException extends NotFoundException {
  constructor(id: string) {
    super(`Account with id '${id}' not found`, ERROR_CODES.NOT_FOUND);
  }
}

export class AccountCannotBeDeletedException extends ForbiddenException {
  constructor(reason: string) {
    super(reason, ERROR_CODES.FORBIDDEN);
  }
}
