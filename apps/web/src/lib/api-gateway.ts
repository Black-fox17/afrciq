import {
  ApiErrorResponseSchema,
  AssessmentIdSchema,
  AuthResponseSchema,
  ClarityQuestionsResponseSchema,
  ClarityResultSchema,
  CsrfTokenResponseSchema,
  parseWithSchema,
  UserIdSchema,
  type AssessmentQuestion,
  type AuthenticatedUser,
  type ClarityResult,
  type LoginRequest,
  type SignupRequest,
  type SubmitAssessmentRequest,
} from '@afrciq/contracts';
import {
  getPublicAssessmentQuestions,
  RuleBasedClarityEngine,
} from '@afrciq/clarity-engine';

export type GatewayResult<T> =
  | { readonly ok: true; readonly data: T }
  | { readonly ok: false; readonly message: string };

export interface AfrciqApiGateway {
  readonly mode: 'demo' | 'live';
  signup(payload: SignupRequest): Promise<GatewayResult<AuthenticatedUser>>;
  login(payload: LoginRequest): Promise<GatewayResult<AuthenticatedUser>>;
  getClarityQuestions(): Promise<GatewayResult<readonly AssessmentQuestion[]>>;
  submitClarityAssessment(
    payload: SubmitAssessmentRequest,
  ): Promise<GatewayResult<ClarityResult>>;
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

function getApiBaseUrl(): string {
  const configured = process.env['NEXT_PUBLIC_API_URL'];
  return configured ? configured.replace(/\/$/, '') : 'http://127.0.0.1:4000';
}

export function isDemoMode(): boolean {
  return process.env['NEXT_PUBLIC_DEMO_MODE'] !== 'false';
}

class DemoApiGateway implements AfrciqApiGateway {
  public readonly mode: 'demo' | 'live' = 'demo';
  private readonly engine = new RuleBasedClarityEngine();

  public async signup(payload: SignupRequest): Promise<GatewayResult<AuthenticatedUser>> {
    await delay(350);
    return {
      ok: true,
      data: {
        id: UserIdSchema.parse('550e8400-e29b-41d4-a716-446655440010'),
        fullName: payload.fullName,
        email: payload.email,
        role: 'USER',
        createdAt: new Date().toISOString(),
      },
    };
  }

  public async login(payload: LoginRequest): Promise<GatewayResult<AuthenticatedUser>> {
    await delay(300);
    const localName = payload.email.split('@')[0] ?? 'Africiq Member';
    return {
      ok: true,
      data: {
        id: UserIdSchema.parse('550e8400-e29b-41d4-a716-446655440010'),
        fullName: localName,
        email: payload.email,
        role: 'USER',
        createdAt: new Date().toISOString(),
      },
    };
  }

  public async getClarityQuestions(): Promise<GatewayResult<readonly AssessmentQuestion[]>> {
    await delay(120);
    return {
      ok: true,
      data: getPublicAssessmentQuestions(),
    };
  }

  public async submitClarityAssessment(
    payload: SubmitAssessmentRequest,
  ): Promise<GatewayResult<ClarityResult>> {
    await delay(450);
    const recommendations = this.engine.evaluate(payload.answers);
    return {
      ok: true,
      data: {
        assessmentId: AssessmentIdSchema.parse('550e8400-e29b-41d4-a716-446655440099'),
        completedAt: new Date().toISOString(),
        engineVersion: this.engine.version,
        recommendations: [...recommendations],
      },
    };
  }
}

class LiveApiGateway implements AfrciqApiGateway {
  public readonly mode: 'demo' | 'live' = 'live';

  private async fetchCsrfToken(baseUrl: string): Promise<string | null> {
    const response = await fetch(`${baseUrl}/api/v1/auth/csrf`, {
      method: 'GET',
      credentials: 'include',
    });

    if (!response.ok) {
      return null;
    }

    const parsed = parseWithSchema(CsrfTokenResponseSchema, await response.json());
    return parsed.ok ? parsed.value.csrfToken : null;
  }

  private async extractError(response: Response, fallback: string): Promise<string> {
    try {
      const parsed = parseWithSchema(ApiErrorResponseSchema, await response.json());
      if (parsed.ok) {
        return parsed.value.message;
      }
    } catch {
      // Fallback to generic error
    }
    return fallback;
  }

  public async signup(payload: SignupRequest): Promise<GatewayResult<AuthenticatedUser>> {
    const baseUrl = getApiBaseUrl();
    try {
      const csrfToken = await this.fetchCsrfToken(baseUrl);
      if (!csrfToken) {
        return { ok: false, message: 'Unable to reach the authentication server.' };
      }

      const response = await fetch(`${baseUrl}/api/v1/auth/signup`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json', 'x-csrf-token': csrfToken },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        return {
          ok: false,
          message: await this.extractError(response, 'Could not create your account.'),
        };
      }

      const parsed = parseWithSchema(AuthResponseSchema, await response.json());
      return parsed.ok
        ? { ok: true, data: parsed.value.user }
        : { ok: false, message: 'Unexpected server response.' };
    } catch {
      return { ok: false, message: 'Network error. Please check your connection.' };
    }
  }

  public async login(payload: LoginRequest): Promise<GatewayResult<AuthenticatedUser>> {
    const baseUrl = getApiBaseUrl();
    try {
      const csrfToken = await this.fetchCsrfToken(baseUrl);
      if (!csrfToken) {
        return { ok: false, message: 'Unable to reach the authentication server.' };
      }

      const response = await fetch(`${baseUrl}/api/v1/auth/login`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json', 'x-csrf-token': csrfToken },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        return {
          ok: false,
          message: await this.extractError(response, 'Invalid email or password.'),
        };
      }

      const parsed = parseWithSchema(AuthResponseSchema, await response.json());
      return parsed.ok
        ? { ok: true, data: parsed.value.user }
        : { ok: false, message: 'Unexpected server response.' };
    } catch {
      return { ok: false, message: 'Network error. Please check your connection.' };
    }
  }

  public async getClarityQuestions(): Promise<GatewayResult<readonly AssessmentQuestion[]>> {
    const baseUrl = getApiBaseUrl();
    try {
      const response = await fetch(`${baseUrl}/api/v1/clarity/questions`, {
        method: 'GET',
        credentials: 'include',
      });

      if (!response.ok) {
        return { ok: false, message: 'Unable to load assessment questions.' };
      }

      const parsed = parseWithSchema(ClarityQuestionsResponseSchema, await response.json());
      return parsed.ok
        ? { ok: true, data: parsed.value.questions }
        : { ok: false, message: 'Unexpected questions format.' };
    } catch {
      return { ok: false, message: 'Network error loading questions.' };
    }
  }

  public async submitClarityAssessment(
    payload: SubmitAssessmentRequest,
  ): Promise<GatewayResult<ClarityResult>> {
    const baseUrl = getApiBaseUrl();
    try {
      const csrfToken = await this.fetchCsrfToken(baseUrl);
      if (!csrfToken) {
        return { ok: false, message: 'Unable to reach the server.' };
      }

      const response = await fetch(`${baseUrl}/api/v1/clarity/submit`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json', 'x-csrf-token': csrfToken },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        return {
          ok: false,
          message: await this.extractError(response, 'Could not submit assessment.'),
        };
      }

      const parsed = parseWithSchema(ClarityResultSchema, await response.json());
      return parsed.ok
        ? { ok: true, data: parsed.value }
        : { ok: false, message: 'Unexpected assessment response.' };
    } catch {
      return { ok: false, message: 'Network error submitting assessment.' };
    }
  }
}

const demoGateway = new DemoApiGateway();
const liveGateway = new LiveApiGateway();

export function getApiGateway(): AfrciqApiGateway {
  return isDemoMode() ? demoGateway : liveGateway;
}
