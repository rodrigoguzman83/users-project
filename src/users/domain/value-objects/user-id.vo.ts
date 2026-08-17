import { randomUUID } from 'crypto';
import { InvalidUserIdException } from '../exceptions/user.exceptions';

export class UserId {
  private static readonly UUID_REGEX =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

  private constructor(private readonly value: string) {}

  static create(): UserId {
    return new UserId(randomUUID());
  }

  static fromString(value: string): UserId {
    const normalizedValue = value.trim();
    if (!this.UUID_REGEX.test(normalizedValue)) {
      throw new InvalidUserIdException(normalizedValue);
    }
    return new UserId(normalizedValue);
  }

  toString(): string {
    return this.value;
  }
}
