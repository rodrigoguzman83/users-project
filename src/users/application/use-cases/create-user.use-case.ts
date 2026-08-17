import { User, UserPrimitives } from 'src/users/domain/user.entity';
import { UserRepository } from 'src/users/domain/ports/user.repository';
import { UserEmail } from 'src/users/domain/value-objects/user-email.vo';
import { UserEmailAlreadyExistsException } from 'src/users/domain/exceptions/user.exceptions';

interface CreateUserUseCaseInput {
  name: string;
  email: string;
}

export class CreateUserUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(props: CreateUserUseCaseInput): Promise<UserPrimitives> {
    const userEmail = UserEmail.create(props.email);
    const existingUser = await this.userRepository.findByEmail(userEmail);

    //validamos que un usuario no exista con el mismo email
    if (existingUser !== null) {
      throw new UserEmailAlreadyExistsException(userEmail.toString());
    }

    //creamos el usuario de dominio
    const user = User.create(props.name, props.email);

    //persistimos el usuario en la fuente de datos
    await this.userRepository.save(user);

    //devolvemos el usuario en formato primitivo
    return user.toPrimitives();
  }
}
