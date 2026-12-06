import type {
  AuthenticatedUser,
  SessionId,
  UserId,
  UserRole,
} from '@afrciq/contracts';

export interface UserEntity {
  readonly id: UserId;
  readonly fullName: string;
  readonly email: string;
  readonly passwordHash: string;
  readonly role: UserRole;
  readonly isActive: boolean;
  readonly createdAt: Date;
}

export interface SessionEntity {
  readonly id: SessionId;
  readonly userId: UserId;
  readonly tokenHash: string;
  readonly expiresAt: Date;
  readonly revokedAt: Date | null;
  readonly createdAt: Date;
}

export interface AuthSessionResult {
  readonly user: AuthenticatedUser;
  readonly rawSessionToken: string;
  readonly expiresAt: Date;
}

export interface CreateUserInput {
  readonly fullName: string;
  readonly email: string;
  readonly passwordHash: string;
  readonly role: UserRole;
}

export interface CreateSessionInput {
  readonly userId: UserId;
  readonly tokenHash: string;
  readonly expiresAt: Date;
}

export interface UserRepositoryPort {
  findByEmail(email: string): Promise<UserEntity | null>;
  findById(id: UserId): Promise<UserEntity | null>;
  create(input: CreateUserInput): Promise<UserEntity>;
}

export interface SessionRepositoryPort {
  create(input: CreateSessionInput): Promise<SessionEntity>;
  findActiveByTokenHash(tokenHash: string, now: Date): Promise<SessionEntity | null>;
  revokeByTokenHash(tokenHash: string, revokedAt: Date): Promise<void>;
  revokeAllForUser(userId: UserId, revokedAt: Date): Promise<void>;
}

export interface PasswordHasherPort {
  hash(plainPassword: string): Promise<string>;
  verify(plainPassword: string, storedHash: string): Promise<boolean>;
}

export interface TokenGeneratorPort {
  generateToken(): string;
  hashToken(rawToken: string): string;
}

export const USER_REPOSITORY_PORT = Symbol('USER_REPOSITORY_PORT');
export const SESSION_REPOSITORY_PORT = Symbol('SESSION_REPOSITORY_PORT');
export const PASSWORD_HASHER_PORT = Symbol('PASSWORD_HASHER_PORT');
export const TOKEN_GENERATOR_PORT = Symbol('TOKEN_GENERATOR_PORT');
export const SESSION_TTL_SECONDS_TOKEN = Symbol('SESSION_TTL_SECONDS_TOKEN');

export function toAuthenticatedUser(user: UserEntity): AuthenticatedUser {
  return {
    id: user.id,
    fullName: user.fullName,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt.toISOString(),
  };
}
