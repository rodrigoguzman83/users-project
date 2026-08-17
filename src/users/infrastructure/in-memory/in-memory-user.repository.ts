import { Injectable } from '@nestjs/common';
import { UserRepository } from 'src/users/domain/ports/user.repository';
import { User, UserPrimitives } from 'src/users/domain/user.entity';
import { UserEmail } from 'src/users/domain/value-objects/user-email.vo';
import { UserId } from 'src/users/domain/value-objects/user-id.vo';

@Injectable()
export class InMemoryUserRepository implements UserRepository {
  private readonly users = new Map<string, UserPrimitives>();

  async save(user: User): Promise<void> {
    const userPrimitives = user.toPrimitives();
    this.users.set(userPrimitives.id, userPrimitives);
    return Promise.resolve();
  }

  async findById(id: UserId): Promise<User | null> {
    const userPrimitives = this.users.get(id.toString());
    const user = userPrimitives ? User.fromPrimitives(userPrimitives) : null;
    return Promise.resolve(user);
  }

  async findByEmail(email: UserEmail): Promise<User | null> {
    const emailPrimitives = email.toString();
    const userPrimitives = [...this.users.values()].find(
      (user) => user.email === emailPrimitives,
    );
    const user = userPrimitives ? User.fromPrimitives(userPrimitives) : null;
    return Promise.resolve(user);
  }

  async findAll(): Promise<User[]> {
    const users = [...this.users.values()].map((user) =>
      User.fromPrimitives(user),
    );
    return Promise.resolve(users);
  }
}
