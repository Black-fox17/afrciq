import { Inject, Injectable } from '@nestjs/common';
import {
  err,
  ok,
  type AuthenticatedUser,
  type DomainError,
  type Result,
} from '@afrciq/contracts';
import {
  SESSION_REPOSITORY_PORT,
  TOKEN_GENERATOR_PORT,
  toAuthenticatedUser,
  USER_REPOSITORY_PORT,
  type SessionRepositoryPort,
  type TokenGeneratorPort,
  type UserRepositoryPort,
} from '../domain/auth.types.js';

@Injectable()
export class GetCurrentUserQuery {
  constructor(
    @Inject(SESSION_REPOSITORY_PORT)
    private readonly sessionRepository: SessionRepositoryPort,
    @Inject(USER_REPOSITORY_PORT)
    private readonly userRepository: UserRepositoryPort,
    @Inject(TOKEN_GENERATOR_PORT)
    private readonly tokenGenerator: TokenGeneratorPort,
  ) {}

  public async execute(
    rawSessionToken: string | undefined,
  ): Promise<Result<AuthenticatedUser, DomainError>> {
    if (!rawSessionToken) {
      return err({
        code: 'UNAUTHORIZED',
        message: 'Authentication required.',
      });
    }

    const tokenHash = this.tokenGenerator.hashToken(rawSessionToken);
    const session = await this.sessionRepository.findActiveByTokenHash(tokenHash, new Date());
    if (!session) {
      return err({
        code: 'UNAUTHORIZED',
        message: 'Session expired or invalid.',
      });
    }

    const user = await this.userRepository.findById(session.userId);
    if (!user || !user.isActive) {
      return err({
        code: 'UNAUTHORIZED',
        message: 'Account is inactive or not found.',
      });
    }

    return ok(toAuthenticatedUser(user));
  }
}
