import {
  BadRequestException,
  ConflictException,
  Controller,
  ForbiddenException,
  Get,
  HttpCode,
  HttpStatus,
  Inject,
  InternalServerErrorException,
  Post,
  Req,
  Res,
  UnauthorizedException,
} from '@nestjs/common';
import type { FastifyReply, FastifyRequest } from 'fastify';
import {
  LoginRequestSchema,
  parseWithSchema,
  SignupRequestSchema,
  type AuthResponse,
  type CsrfTokenResponse,
  type DomainError,
} from '@afrciq/contracts';
import { loadApiEnvConfig } from '../../../shared/config/env.config.js';
import { GetCurrentUserQuery } from '../application/get-current-user.query.js';
import { LoginCommand } from '../application/login.command.js';
import { LogoutCommand } from '../application/logout.command.js';
import { SignupCommand } from '../application/signup.command.js';
import { TOKEN_GENERATOR_PORT, type TokenGeneratorPort } from '../domain/auth.types.js';
import { constantTimeEqual } from '../infrastructure/crypto-token-generator.js';
import {
  getAuthCookieNames,
  getClearCookieOptions,
  getCsrfCookieOptions,
  getSessionCookieOptions,
} from './cookie-config.js';

function throwHttpForDomainError(error: DomainError): never {
  switch (error.code) {
    case 'VALIDATION_ERROR':
      throw new BadRequestException({
        code: error.code,
        message: error.message,
        fields: error.fields,
      });
    case 'CONFLICT':
      throw new ConflictException({ code: error.code, message: error.message });
    case 'UNAUTHORIZED':
      throw new UnauthorizedException({ code: error.code, message: error.message });
    case 'FORBIDDEN':
      throw new ForbiddenException({ code: error.code, message: error.message });
    case 'NOT_FOUND':
      throw new BadRequestException({ code: error.code, message: error.message });
    case 'INTERNAL_ERROR':
      throw new InternalServerErrorException({ code: error.code, message: error.message });
  }
}

@Controller('auth')
export class AuthController {
  private readonly isProduction: boolean;

  constructor(
    @Inject(SignupCommand)
    private readonly signupCommand: SignupCommand,
    @Inject(LoginCommand)
    private readonly loginCommand: LoginCommand,
    @Inject(LogoutCommand)
    private readonly logoutCommand: LogoutCommand,
    @Inject(GetCurrentUserQuery)
    private readonly getCurrentUserQuery: GetCurrentUserQuery,
    @Inject(TOKEN_GENERATOR_PORT)
    private readonly tokenGenerator: TokenGeneratorPort,
  ) {
    this.isProduction = loadApiEnvConfig().NODE_ENV === 'production';
  }

  private assertValidCsrf(request: FastifyRequest): void {
    const cookieNames = getAuthCookieNames(this.isProduction);
    const cookieToken = request.cookies[cookieNames.csrf];
    const headerValue = request.headers['x-csrf-token'];
    const headerToken = typeof headerValue === 'string' ? headerValue : undefined;

    if (!cookieToken || !headerToken || !constantTimeEqual(cookieToken, headerToken)) {
      throw new ForbiddenException({
        code: 'FORBIDDEN',
        message: 'Invalid or missing CSRF token.',
      });
    }
  }

  @Get('csrf')
  public getCsrfToken(@Res({ passthrough: true }) reply: FastifyReply): CsrfTokenResponse {
    const cookieNames = getAuthCookieNames(this.isProduction);
    const csrfToken = this.tokenGenerator.generateToken();

    reply.header('Cache-Control', 'no-store');
    reply.setCookie(cookieNames.csrf, csrfToken, getCsrfCookieOptions(this.isProduction));

    return { csrfToken };
  }

  @Post('signup')
  @HttpCode(HttpStatus.CREATED)
  public async signup(
    @Req() request: FastifyRequest,
    @Res({ passthrough: true }) reply: FastifyReply,
  ): Promise<AuthResponse> {
    this.assertValidCsrf(request);

    const parsed = parseWithSchema(SignupRequestSchema, request.body);
    if (!parsed.ok) {
      throwHttpForDomainError(parsed.error);
    }

    const result = await this.signupCommand.execute(parsed.value);
    if (!result.ok) {
      throwHttpForDomainError(result.error);
    }

    const cookieNames = getAuthCookieNames(this.isProduction);
    reply.header('Cache-Control', 'no-store');
    reply.setCookie(
      cookieNames.session,
      result.value.rawSessionToken,
      getSessionCookieOptions(this.isProduction, result.value.expiresAt),
    );

    return { user: result.value.user };
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  public async login(
    @Req() request: FastifyRequest,
    @Res({ passthrough: true }) reply: FastifyReply,
  ): Promise<AuthResponse> {
    this.assertValidCsrf(request);

    const parsed = parseWithSchema(LoginRequestSchema, request.body);
    if (!parsed.ok) {
      throwHttpForDomainError(parsed.error);
    }

    const result = await this.loginCommand.execute(parsed.value);
    if (!result.ok) {
      throwHttpForDomainError(result.error);
    }

    const cookieNames = getAuthCookieNames(this.isProduction);
    reply.header('Cache-Control', 'no-store');
    reply.setCookie(
      cookieNames.session,
      result.value.rawSessionToken,
      getSessionCookieOptions(this.isProduction, result.value.expiresAt),
    );

    return { user: result.value.user };
  }

  @Post('logout')
  @HttpCode(HttpStatus.OK)
  public async logout(
    @Req() request: FastifyRequest,
    @Res({ passthrough: true }) reply: FastifyReply,
  ): Promise<{ readonly ok: true }> {
    this.assertValidCsrf(request);

    const cookieNames = getAuthCookieNames(this.isProduction);
    const rawSessionToken = request.cookies[cookieNames.session];

    await this.logoutCommand.execute(rawSessionToken);

    reply.header('Cache-Control', 'no-store');
    reply.clearCookie(cookieNames.session, getClearCookieOptions(this.isProduction));

    return { ok: true };
  }

  @Get('me')
  public async me(
    @Req() request: FastifyRequest,
    @Res({ passthrough: true }) reply: FastifyReply,
  ): Promise<AuthResponse> {
    const cookieNames = getAuthCookieNames(this.isProduction);
    const rawSessionToken = request.cookies[cookieNames.session];

    const result = await this.getCurrentUserQuery.execute(rawSessionToken);
    if (!result.ok) {
      throwHttpForDomainError(result.error);
    }

    reply.header('Cache-Control', 'no-store');
    return { user: result.value };
  }
}
