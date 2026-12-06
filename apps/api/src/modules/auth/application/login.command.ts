import { Inject, Injectable } from '@nestjs/common';
import {
  err,
  ok,
  type DomainError,
  type LoginRequest,
  type Result,
} from '@afrciq/contracts';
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
export class LoginCommand {
  constructor(
    @Inject(USER_REPOSITORY_PORT)
    private readonly userRepository: UserRepositoryPort,
    @Inject(SESSION_REPOSITORY_PORT)
    private readonly sessionRepository: SessionRepositoryPort,
    @Inject(PASSWORD_HASHER_PORT)
    private readonly passwordHasher: PasswordHasherPort,
    @Inject(TOKEN_GENERATOR_PORT)
    private readonly tokenGenerator: TokenGeneratorPort,
    @Inject(SESSION_TTL_SECONDS_TOKEN)
    private readonly sessionTtlSeconds: number,
  ) {}

  public async execute(input: LoginRequest): Promise<Result<AuthSessionResult, DomainError>> {
    const user = await this.userRepository.findByEmail(input.email);
    if (!user || !user.isActive) {
      return err({
        code: 'UNAUTHORIZED',
        message: 'Invalid email or password.',
      });
    }

    const isPasswordValid = await this.passwordHasher.verify(input.password, user.passwordHash);
    if (!isPasswordValid) {
      return err({
        code: 'UNAUTHORIZED',
        message: 'Invalid email or password.',
      });
    }

    const rawSessionToken = this.tokenGenerator.generateToken();
    const tokenHash = this.tokenGenerator.hashToken(rawSessionToken);
    const expiresAt = new Date(Date.now() + this.sessionTtlSeconds * 1000);

    await this.sessionRepository.create({
      userId: user.id,
      tokenHash,
      expiresAt,
    });

    return ok({
      user: toAuthenticatedUser(user),
      rawSessionToken,
      expiresAt,
    });
  }
}
