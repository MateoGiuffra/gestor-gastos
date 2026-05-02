import { AppException } from "./AppException";
import { ERROR_CODES, HTTP_STATUS } from "../../constants/errorCodes";

export class BadRequestException extends AppException {
  constructor(
    message: string = "Bad Request",
    errorCode: string = ERROR_CODES.BAD_REQUEST,
    errors: any[] = []
  ) {
    super(message, HTTP_STATUS.BAD_REQUEST, errorCode, errors);
  }
}

export class NotFoundException extends AppException {
  constructor(
    message: string = "Resource Not Found",
    errorCode: string = ERROR_CODES.NOT_FOUND
  ) {
    super(message, HTTP_STATUS.NOT_FOUND, errorCode);
  }
}

export class UnauthorizedException extends AppException {
  constructor(
    message: string = "Unauthorized",
    errorCode: string = ERROR_CODES.UNAUTHORIZED
  ) {
    super(message, HTTP_STATUS.UNAUTHORIZED, errorCode);
  }
}

export class ForbiddenException extends AppException {
  constructor(
    message: string = "Forbidden",
    errorCode: string = ERROR_CODES.FORBIDDEN
  ) {
    super(message, HTTP_STATUS.FORBIDDEN, errorCode);
  }
}

export class ConflictException extends AppException {
  constructor(
    message: string = "Conflict",
    errorCode: string = ERROR_CODES.CONFLICT
  ) {
    super(message, HTTP_STATUS.CONFLICT, errorCode);
  }
}

export class InternalServerException extends AppException {
  constructor(
    message: string = "Internal Server Error",
    errorCode: string = ERROR_CODES.INTERNAL_SERVER_ERROR
  ) {
    super(message, HTTP_STATUS.INTERNAL_SERVER_ERROR, errorCode, [], false);
  }
}
