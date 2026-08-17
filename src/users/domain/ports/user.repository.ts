// aca vamos a definir las operaciones que vamos a necesitar para persistir y recuperar usuarios de la fuente de datos
import { User } from '../user.entity';
import { UserEmail } from '../value-objects/user-email.vo';
import { UserId } from '../value-objects/user-id.vo';

export interface UserRepository {
  save(user: User): Promise<void>;
  findById(id: UserId): Promise<User | null>;
  findByEmail(email: UserEmail): Promise<User | null>;
  findAll(): Promise<User[]>;
}

// esto es un token para que el contenedor de inyeccion de dependencias pueda resolver la implementacion de la interfaz
export const USER_REPOSITORY = Symbol('USER_REPOSITORY');
