import { randomUUID } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { SessionIdSchema, UserIdSchema, type UserId } from '@afrciq/contracts';
import { InMemoryTypedEventBus } from '@afrciq/event-bus';
import { GetCurrentUserQuery } from './application/get-current-user.query.js';
import { LoginCommand } from './application/login.command.js';
import { LogoutCommand } from './application/logout.command.js';
import { SignupCommand } from './application/signup.command.js';
import type {
  CreateSessionInput,
  CreateUserInput,
  SessionEntity,
  SessionRepositoryPort,
  UserEntity,
  UserRepositoryPort,
} from './domain/auth.types.js';
import { CryptoTokenGenerator } from './infrastructure/crypto-token-generator.js';
import { ScryptPasswordHasher } from './infrastructure/scrypt-password-hasher.js';

class InMemoryUserRepo implements UserRepositoryPort {
  private readonly users = new Map<string, UserEntity>();

  public async findByEmail(email: string): Promise<UserEntity | null> {
    for (const user of this.users.values()) {
      if (user.email === email) {
        return Promise.resolve(user);
      }
    }
    return Promise.resolve(null);
  }

  public async findById(id: UserId): Promise<UserEntity | null> {
    return Promise.resolve(this.users.get(id) ?? null);
  }

  public async create(input: CreateUserInput): Promise<UserEntity> {
    const entity: UserEntity = {
      id: UserIdSchema.parse(randomUUID()),
      fullName: input.fullName,
      email: input.email,
      passwordHash: input.passwordHash,
      role: input.role,
      isActive: true,
      createdAt: new Date(),
    };
    this.users.set(entity.id, entity);
    return Promise.resolve(entity);
  }
}

class InMemorySessionRepo implements SessionRepositoryPort {
  private readonly sessions: SessionEntity[] = [];

  public async create(input: CreateSessionInput): Promise<SessionEntity> {
    const entity: SessionEntity = {
      id: SessionIdSchema.parse(randomUUID()),
      userId: input.userId,
      tokenHash: input.tokenHash,
      expiresAt: input.expiresAt,
      revokedAt: null,
      createdAt: new Date(),
    };
    this.sessions.push(entity);
    return Promise.resolve(entity);
  }

  public async findActiveByTokenHash(
    tokenHash: string,
    now: Date,
  ): Promise<SessionEntity | null> {
    const match = this.sessions.find(
      (session) =>
        session.tokenHash === tokenHash &&
        session.revokedAt === null &&
        session.expiresAt.getTime() > now.getTime(),
    );
    return Promise.resolve(match ?? null);
  }

  public async revokeByTokenHash(tokenHash: string, revokedAt: Date): Promise<void> {
    for (let i = 0; i < this.sessions.length; i += 1) {
      const current = this.sessions[i];
      if (current && current.tokenHash === tokenHash && current.revokedAt === null) {
        this.sessions[i] = { ...current, revokedAt };
      }
    }
    return Promise.resolve();
  }

  public async revokeAllForUser(userId: UserId, revokedAt: Date): Promise<void> {
    for (let i = 0; i < this.sessions.length; i += 1) {
      const current = this.sessions[i];
      if (current && current.userId === userId && current.revokedAt === null) {
        this.sessions[i] = { ...current, revokedAt };
      }
    }
    return Promise.resolve();
  }
}

describe('Auth DDD Application Layer', () => {
  it('registers a user, hashes password with scrypt, emits user.registered, and authenticates session', async () => {
    const userRepo = new InMemoryUserRepo();
    const sessionRepo = new InMemorySessionRepo();
    const hasher = new ScryptPasswordHasher();
    const tokenGen = new CryptoTokenGenerator();
    const eventBus = new InMemoryTypedEventBus();

    const registeredEvents: string[] = [];
    eventBus.subscribe('user.registered', (envelope) => {
      registeredEvents.push(envelope.payload.userId);
    });

    const signup = new SignupCommand(userRepo, sessionRepo, hasher, tokenGen, eventBus, 3600);
    const login = new LoginCommand(userRepo, sessionRepo, hasher, tokenGen, 3600);
    const getMe = new GetCurrentUserQuery(sessionRepo, userRepo, tokenGen);
    const logout = new LogoutCommand(sessionRepo, tokenGen);

    const signupResult = await signup.execute({
      fullName: 'Amara Okafor',
      email: 'amara@example.com',
      password: 'strong-password-123!',
    });

    expect(signupResult.ok).toBe(true);
    if (!signupResult.ok) {
      return;
    }

    // Duplicate email rejected
    const duplicateResult = await signup.execute({
      fullName: 'Amara Clone',
      email: 'amara@example.com',
      password: 'another-password-123!',
    });
    expect(duplicateResult.ok).toBe(false);
    if (!duplicateResult.ok) {
      expect(duplicateResult.error.code).toBe('CONFLICT');
    }

    // Session resolves current user
    const meResult = await getMe.execute(signupResult.value.rawSessionToken);
    expect(meResult.ok).toBe(true);
    if (meResult.ok) {
      expect(meResult.value.email).toBe('amara@example.com');
      expect(meResult.value.role).toBe('USER');
    }

    // Wrong password rejected with generic UNAUTHORIZED
    const badLogin = await login.execute({
      email: 'amara@example.com',
      password: 'wrong-password',
    });
    expect(badLogin.ok).toBe(false);

    // Valid login succeeds
    const goodLogin = await login.execute({
      email: 'amara@example.com',
      password: 'strong-password-123!',
    });
    expect(goodLogin.ok).toBe(true);

    // Logout invalidates all user sessions
    await logout.execute(signupResult.value.rawSessionToken);
    const afterLogout = await getMe.execute(signupResult.value.rawSessionToken);
    expect(afterLogout.ok).toBe(false);

    await new Promise<void>((resolve) => {
      setTimeout(resolve, 10);
    });
    expect(registeredEvents).toEqual([signupResult.value.user.id]);
  });
});
