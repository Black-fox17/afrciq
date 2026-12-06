import { Inject, Injectable } from '@nestjs/common';
import {
  err,
  ok,
  type DomainError,
  type Result,
  type SignupRequest,
} from '@afrciq/contracts';
import type { EventBusPort } from '@afrciq/event-bus';
import { EVENT_BUS_PORT } from '../../../shared/events/event-bus.module.js';
import {
  PASSWORD_HASHER_PORT,
  SESSION_REPOSITORY_PORT,
  SESSION_TTL_SECONDS_TOKEN,
  TOKEN_GENERATOR_PORT,
  toAuthenticatedUser,
  USER_REPOSITORY_PORT,
  type AuthSessionResult,
  type PasswordHasherPort,
  type SessionRepositoryPort,
  type TokenGeneratorPort,
  type UserRepositoryPort,
} from '../domain/auth.types.js';

@Injectable()
export class SignupCommand {
  constructor(
    @Inject(USER_REPOSITORY_PORT)
    private readonly userRepository: UserRepositoryPort,
    @Inject(SESSION_REPOSITORY_PORT)
    private readonly sessionRepository: SessionRepositoryPort,
    @Inject(PASSWORD_HASHER_PORT)
    private readonly passwordHasher: PasswordHasherPort,
    @Inject(TOKEN_GENERATOR_PORT)
    private readonly tokenGenerator: TokenGeneratorPort,
    @Inject(EVENT_BUS_PORT)
    private readonly eventBus: EventBusPort,
    @Inject(SESSION_TTL_SECONDS_TOKEN)
    private readonly sessionTtlSeconds: number,
  ) {}

  public async execute(input: SignupRequest): Promise<Result<AuthSessionResult, DomainError>> {
    const existing = await this.userRepository.findByEmail(input.email);
    if (existing) {
      return err({
        code: 'CONFLICT',
        message: 'An account with this email already exists.',
      });
    }

    const passwordHash = await this.passwordHasher.hash(input.password);
    const createdUser = await this.userRepository.create({
      fullName: input.fullName,
      email: input.email,
      passwordHash,
      role: 'USER',
    });

    const rawSessionToken = this.tokenGenerator.generateToken();
    const tokenHash = this.tokenGenerator.hashToken(rawSessionToken);
    const expiresAt = new Date(Date.now() + this.sessionTtlSeconds * 1000);

    await this.sessionRepository.create({
      userId: createdUser.id,
      tokenHash,
      expiresAt,
    });

    this.eventBus.publish('user.registered', {
      userId: createdUser.id,
      role: createdUser.role,
      registeredAt: createdUser.createdAt.toISOString(),
    });

    return ok({
      user: toAuthenticatedUser(createdUser),
      rawSessionToken,
      expiresAt,
    });
  }
}
