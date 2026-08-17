import { DomainException } from 'src/shared/domain/exceptions/domain.exception';

const INVALID_USER_NAME = 'INVALID_USER_NAME';
const INVALID_EMAIL = 'INVALID_EMAIL';
const INVALID_USER_ID = 'INVALID_USER_ID';

export class InvalidUserNameException extends DomainException {
  constructor(value: string) {
    super(`The user name ${value} is invalid`, INVALID_USER_NAME);
  }
}

export class InvalidUserEmailException extends DomainException {
  constructor(value: string) {
    super(`The email ${value} is invalid`, INVALID_EMAIL);
  }
}

export class InvalidUserIdException extends DomainException {
  constructor(value: string) {
    super(`The user id ${value} is invalid`, INVALID_USER_ID);
  }
}

export class UserEmailAlreadyExistsException extends DomainException {
  constructor(value: string) {
    super(`The user with email ${value} already exists`, INVALID_EMAIL);
  }
}
