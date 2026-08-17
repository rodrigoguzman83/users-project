import { InvalidUserEmailException } from '../exceptions/user.exceptions';

export class UserEmail {
  private static readonly EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  private constructor(private readonly value: string) {}

  static create(value: string): UserEmail {
    const normalizedValue = value.trim().toLowerCase();

    if (!this.EMAIL_REGEX.test(normalizedValue)) {
      throw new InvalidUserEmailException(normalizedValue);
    }
    return new UserEmail(normalizedValue);
  }

  toString(): string {
    return this.value;
  }
}
