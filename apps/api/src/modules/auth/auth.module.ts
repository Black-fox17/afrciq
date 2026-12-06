import { Module } from '@nestjs/common';
import { loadApiEnvConfig } from '../../shared/config/env.config.js';
import { GetCurrentUserQuery } from './application/get-current-user.query.js';
import { LoginCommand } from './application/login.command.js';
import { LogoutCommand } from './application/logout.command.js';
import { SignupCommand } from './application/signup.command.js';
import {
  PASSWORD_HASHER_PORT,
  SESSION_REPOSITORY_PORT,
  SESSION_TTL_SECONDS_TOKEN,
  TOKEN_GENERATOR_PORT,
  USER_REPOSITORY_PORT,
} from './domain/auth.types.js';
import { CryptoTokenGenerator } from './infrastructure/crypto-token-generator.js';
import { DrizzleSessionRepository } from './infrastructure/drizzle-session.repository.js';
import { DrizzleUserRepository } from './infrastructure/drizzle-user.repository.js';
import { ScryptPasswordHasher } from './infrastructure/scrypt-password-hasher.js';
import { AuthController } from './presentation/auth.controller.js';
import { AuthSessionGuard } from './presentation/rbac.guard.js';

@Module({
  controllers: [AuthController],
  providers: [
    SignupCommand,
    LoginCommand,
    LogoutCommand,
    GetCurrentUserQuery,
    AuthSessionGuard,
    {
      provide: USER_REPOSITORY_PORT,
      useClass: DrizzleUserRepository,
    },
    {
      provide: SESSION_REPOSITORY_PORT,
      useClass: DrizzleSessionRepository,
    },
    {
      provide: PASSWORD_HASHER_PORT,
      useClass: ScryptPasswordHasher,
    },
    {
      provide: TOKEN_GENERATOR_PORT,
      useClass: CryptoTokenGenerator,
    },
    {
      provide: SESSION_TTL_SECONDS_TOKEN,
      useFactory: (): number => loadApiEnvConfig().SESSION_TTL_SECONDS,
    },
  ],
  exports: [GetCurrentUserQuery, AuthSessionGuard],
})
export class AuthModule {}
