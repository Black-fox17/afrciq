import { Inject, Injectable } from '@nestjs/common';
import {
  SESSION_REPOSITORY_PORT,
  TOKEN_GENERATOR_PORT,
  type SessionRepositoryPort,
  type TokenGeneratorPort,
} from '../domain/auth.types.js';

@Injectable()
export class LogoutCommand {
  constructor(
    @Inject(SESSION_REPOSITORY_PORT)
    private readonly sessionRepository: SessionRepositoryPort,
    @Inject(TOKEN_GENERATOR_PORT)
    private readonly tokenGenerator: TokenGeneratorPort,
  ) {}

  public async execute(rawSessionToken: string | undefined): Promise<void> {
    if (!rawSessionToken) {
      return;
    }

    const tokenHash = this.tokenGenerator.hashToken(rawSessionToken);
    const activeSession = await this.sessionRepository.findActiveByTokenHash(tokenHash, new Date());
    if (activeSession) {
      await this.sessionRepository.revokeAllForUser(activeSession.userId, new Date());
      return;
    }

    await this.sessionRepository.revokeByTokenHash(tokenHash, new Date());
  }
}
