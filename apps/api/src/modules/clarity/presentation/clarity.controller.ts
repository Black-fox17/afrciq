import {
  BadRequestException,
  Controller,
  ForbiddenException,
  Get,
  HttpCode,
  HttpStatus,
  Inject,
  NotFoundException,
  Post,
  Req,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import {
  parseWithSchema,
  SubmitAssessmentRequestSchema,
  type ClarityQuestionsResponse,
  type ClarityResult,
} from '@afrciq/contracts';
import { loadApiEnvConfig } from '../../../shared/config/env.config.js';
import { constantTimeEqual } from '../../auth/infrastructure/crypto-token-generator.js';
import { getAuthCookieNames } from '../../auth/presentation/cookie-config.js';
import {
  AuthSessionGuard,
  type AuthenticatedFastifyRequest,
} from '../../auth/presentation/rbac.guard.js';
import { GetLatestAssessmentQuery } from '../application/get-latest-assessment.query.js';
import { GetClarityQuestionsQuery } from '../application/get-questions.query.js';
import { SubmitAssessmentCommand } from '../application/submit-assessment.command.js';

@Controller('clarity')
export class ClarityController {
  private readonly isProduction: boolean;

  constructor(
    @Inject(GetClarityQuestionsQuery)
    private readonly getQuestionsQuery: GetClarityQuestionsQuery,
    @Inject(SubmitAssessmentCommand)
    private readonly submitAssessmentCommand: SubmitAssessmentCommand,
    @Inject(GetLatestAssessmentQuery)
    private readonly getLatestAssessmentQuery: GetLatestAssessmentQuery,
  ) {
    this.isProduction = loadApiEnvConfig().NODE_ENV === 'production';
  }

  private assertValidCsrf(request: AuthenticatedFastifyRequest): void {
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

  @Get('questions')
  public getQuestions(): ClarityQuestionsResponse {
    return this.getQuestionsQuery.execute();
  }

  @Post('submit')
  @UseGuards(AuthSessionGuard)
  @HttpCode(HttpStatus.CREATED)
  public async submit(@Req() request: AuthenticatedFastifyRequest): Promise<ClarityResult> {
    this.assertValidCsrf(request);

    const user = request.authenticatedUser;
    if (!user) {
      throw new UnauthorizedException({
        code: 'UNAUTHORIZED',
        message: 'Authentication required.',
      });
    }

    const parsed = parseWithSchema(SubmitAssessmentRequestSchema, request.body);
    if (!parsed.ok) {
      throw new BadRequestException({
        code: parsed.error.code,
        message: parsed.error.message,
        fields: parsed.error.fields,
      });
    }

    const result = await this.submitAssessmentCommand.execute(user.id, parsed.value);
    if (!result.ok) {
      throw new BadRequestException({
        code: result.error.code,
        message: result.error.message,
      });
    }

    return result.value;
  }

  @Get('latest')
  @UseGuards(AuthSessionGuard)
  public async getLatest(@Req() request: AuthenticatedFastifyRequest): Promise<ClarityResult> {
    const user = request.authenticatedUser;
    if (!user) {
      throw new UnauthorizedException({
        code: 'UNAUTHORIZED',
        message: 'Authentication required.',
      });
    }

    const result = await this.getLatestAssessmentQuery.execute(user.id);
    if (!result.ok) {
      throw new NotFoundException({
        code: result.error.code,
        message: result.error.message,
      });
    }

    return result.value;
  }
}
