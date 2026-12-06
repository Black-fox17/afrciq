import {
  ForbiddenException,
  Inject,
  Injectable,
  SetMetadata,
  UnauthorizedException,
  type CanActivate,
  type CustomDecorator,
  type ExecutionContext,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import type { FastifyRequest } from 'fastify';
import type { AuthenticatedUser, UserRole } from '@afrciq/contracts';
import { loadApiEnvConfig } from '../../../shared/config/env.config.js';
import { GetCurrentUserQuery } from '../application/get-current-user.query.js';
import { getAuthCookieNames } from './cookie-config.js';

export const ROLES_METADATA_KEY = 'afrciq:roles';

export function Roles(...roles: readonly UserRole[]): CustomDecorator<string> {
  return SetMetadata(ROLES_METADATA_KEY, roles);
}

export interface AuthenticatedFastifyRequest extends FastifyRequest {
  authenticatedUser?: AuthenticatedUser;
}

@Injectable()
export class AuthSessionGuard implements CanActivate {
  private readonly isProduction: boolean;

  constructor(
    @Inject(GetCurrentUserQuery)
    private readonly getCurrentUserQuery: GetCurrentUserQuery,
    @Inject(Reflector)
    private readonly reflector: Reflector,
  ) {
    this.isProduction = loadApiEnvConfig().NODE_ENV === 'production';
  }

  public async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AuthenticatedFastifyRequest>();
    const cookieNames = getAuthCookieNames(this.isProduction);
    const rawSessionToken = request.cookies[cookieNames.session];

    const result = await this.getCurrentUserQuery.execute(rawSessionToken);
    if (!result.ok) {
      throw new UnauthorizedException({
        code: 'UNAUTHORIZED',
        message: 'Authentication required.',
      });
    }

    request.authenticatedUser = result.value;

    const requiredRoles = this.reflector.getAllAndOverride<readonly UserRole[] | undefined>(
      ROLES_METADATA_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (requiredRoles && requiredRoles.length > 0) {
      if (!requiredRoles.includes(result.value.role)) {
        throw new ForbiddenException({
          code: 'FORBIDDEN',
          message: 'Insufficient permissions.',
        });
      }
    }

    return true;
  }
}
