import { InvalidUserNameException } from '../exceptions/user.exceptions';

// aca van las validaciones y reglas de negocio para la entidad User
export class UserName {
  private static readonly MIN_LENGTH = 3;
  private static readonly MAX_LENGTH = 60;

  private constructor(private readonly value: string) {}

  static create(value: string): UserName {
    const normalizedValue = value.trim().replace(/\s+/g, ' ');

    if (normalizedValue.length < this.MIN_LENGTH) {
      throw new InvalidUserNameException(value);
    }
    if (normalizedValue.length > this.MAX_LENGTH) {
      throw new InvalidUserNameException(value);
    }
    return new UserName(normalizedValue);
  }

  toString(): string {
    return this.value;
  }
}
