import { UserEmail } from './value-objects/user-email.vo';
import { UserName } from './value-objects/user-name.vo';
import { UserId } from './value-objects/user-id.vo';

export interface UserPrimitives {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

// esto es una entidad de dominio porque tiene identidad y ademas un comportamiento y reglas de negocio asociadas a la misma
export class User {
  private constructor(
    private readonly id: UserId,
    private name: UserName,
    private email: UserEmail,
    private readonly createdAt: Date,
    private updatedAt: Date,
  ) {}

  static create(name: string, email: string): User {
    const dateNow = new Date();
    const userName = UserName.create(name);
    const userEmail = UserEmail.create(email);
    const userId = UserId.create();

    return new User(userId, userName, userEmail, dateNow, dateNow);
  }

  update(name: string, email: string): void {
    if (name !== this.name.toString()) {
      this.name = UserName.create(name);
      this.updateUpdatedAt();
    }
    if (email !== this.email.toString()) {
      this.email = UserEmail.create(email);
      this.updateUpdatedAt();
    }
  }

  static fromPrimitives(props: UserPrimitives): User {
    const userId = UserId.fromString(props.id);
    const userName = UserName.create(props.name);
    const userEmail = UserEmail.create(props.email);
    const createdAt = props.createdAt;
    const updatedAt = props.updatedAt;
    return new User(userId, userName, userEmail, createdAt, updatedAt);
  }

  toPrimitives(): UserPrimitives {
    return {
      id: this.id.toString(),
      name: this.name.toString(),
      email: this.email.toString(),
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }

  private updateUpdatedAt(): void {
    this.updatedAt = new Date();
  }
}
