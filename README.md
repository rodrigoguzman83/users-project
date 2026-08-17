# users-project

API de usuarios con **NestJS**, **arquitectura hexagonal** (ports & adapters) y **Domain-Driven Design**.

El dominio no depende de NestJS ni de una base de datos. La persistencia se conecta por un puerto; hoy el adapter es un repositorio en memoria.

## Stack

- NestJS 11
- TypeScript
- Yarn

## Requisitos

- Node.js 20+
- Yarn

## Setup

```bash
yarn install
```

## Scripts

```bash
# desarrollo (watch)
yarn start:dev

# producción
yarn build
yarn start:prod

# tests
yarn test
yarn test:e2e
yarn test:cov

# lint y formato
yarn lint
yarn format
```

La app escucha en `PORT` o, si no está definido, en `3000`.

## Arquitectura

Cada módulo de negocio se parte en tres capas. Las dependencias van hacia adentro: infraestructura y aplicación dependen del dominio; el dominio no conoce frameworks ni adapters.

```
infrastructure  →  application  →  domain
                                      ↑
                                   shared
```

| Capa | Carpeta | Responsabilidad |
|---|---|---|
| Dominio | `src/users/domain` | Entidad, value objects, excepciones y puerto del repositorio |
| Aplicación | `src/users/application` | Casos de uso: orquestan reglas y persistencia |
| Infraestructura | `src/users/infrastructure` | Adapters (hoy, repositorio in-memory) |
| Shared | `src/shared` | Código de dominio transversal (excepción base) |

## Estructura

```
src/
├── main.ts
├── app.module.ts
├── shared/
│   └── domain/exceptions/domain.exception.ts
└── users/
    ├── users.module.ts
    ├── domain/
    │   ├── user.entity.ts
    │   ├── value-objects/
    │   ├── exceptions/
    │   └── ports/user.repository.ts
    ├── application/
    │   └── use-cases/create-user.use-case.ts
    └── infrastructure/
        └── in-memory/in-memory-user.repository.ts
```

### Dominio

- **`User`**: entidad con identidad (`UserId`) y comportamiento (`create`, `update`).
- **Value objects** (`UserName`, `UserEmail`, `UserId`): validan nombre, email y UUID. El constructor es privado; se crean por factory methods.
- **Excepciones**: heredan de `DomainException` (`InvalidUserNameException`, `InvalidUserEmailException`, `InvalidUserIdException`, `UserEmailAlreadyExistsException`).
- **`UserRepository`**: puerto. Define `save`, `findById`, `findByEmail` y `findAll`. El token `USER_REPOSITORY` sirve para inyectar la implementación en NestJS.

`toPrimitives` / `fromPrimitives` son el puente entre el modelo de dominio y el almacenamiento.

### Aplicación

`CreateUserUseCase`:

1. Valida el email.
2. Rechaza si ya existe un usuario con ese email.
3. Crea la entidad `User`.
4. La persiste por el puerto.
5. Devuelve primitivos.

### Infraestructura

`InMemoryUserRepository` implementa el puerto con un `Map`. Permite desarrollar y testear sin base de datos. Se puede reemplazar por TypeORM, Prisma u otro adapter sin tocar dominio ni caso de uso.

## Estado actual

Implementado:

- Módulo `users` y su estructura hexagonal
- Entidad, value objects y excepciones de dominio
- Puerto `UserRepository` + adapter in-memory
- Caso de uso `CreateUser`

Pendiente:

- Binding en `UsersModule` (`USER_REPOSITORY` → `InMemoryUserRepository`)
- Controller HTTP y DTOs
- Filtro que traduzca `DomainException` a status HTTP
- Casos de uso de listado, detalle y actualización
- Adapter de persistencia real
