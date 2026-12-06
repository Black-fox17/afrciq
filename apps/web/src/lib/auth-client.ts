import {
  ApiErrorResponseSchema,
  AuthResponseSchema,
  CsrfTokenResponseSchema,
  parseWithSchema,
  type AuthenticatedUser,
  type LoginRequest,
  type SignupRequest,
} from '@afrciq/contracts';

export type AuthClientResult =
  | { readonly ok: true; readonly user: AuthenticatedUser }
  | { readonly ok: false; readonly message: string };

function getApiBaseUrl(): string {
  const configured = process.env['NEXT_PUBLIC_API_URL'];
  return configured ? configured.replace(/\/$/, '') : 'http://127.0.0.1:4000';
}

async function fetchCsrfToken(baseUrl: string): Promise<string | null> {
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

async function extractErrorMessage(response: Response, fallback: string): Promise<string> {
  try {
    const parsed = parseWithSchema(ApiErrorResponseSchema, await response.json());
    if (parsed.ok) {
      return parsed.value.message;
    }
  } catch {
    // Fall through to generic message
  }
  return fallback;
}

export async function submitSignup(payload: SignupRequest): Promise<AuthClientResult> {
  const baseUrl = getApiBaseUrl();

  try {
    const csrfToken = await fetchCsrfToken(baseUrl);
    if (!csrfToken) {
      return { ok: false, message: 'Unable to reach the authentication server.' };
    }

    const response = await fetch(`${baseUrl}/api/v1/auth/signup`, {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        'x-csrf-token': csrfToken,
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const message = await extractErrorMessage(response, 'Could not create your account.');
      return { ok: false, message };
    }

    const parsed = parseWithSchema(AuthResponseSchema, await response.json());
    if (!parsed.ok) {
      return { ok: false, message: 'Unexpected response from server.' };
    }

    return { ok: true, user: parsed.value.user };
  } catch {
    return { ok: false, message: 'Network error. Please check your connection and try again.' };
  }
}

export async function submitLogin(payload: LoginRequest): Promise<AuthClientResult> {
  const baseUrl = getApiBaseUrl();

  try {
    const csrfToken = await fetchCsrfToken(baseUrl);
    if (!csrfToken) {
      return { ok: false, message: 'Unable to reach the authentication server.' };
    }

    const response = await fetch(`${baseUrl}/api/v1/auth/login`, {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        'x-csrf-token': csrfToken,
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const message = await extractErrorMessage(response, 'Invalid email or password.');
      return { ok: false, message };
    }

    const parsed = parseWithSchema(AuthResponseSchema, await response.json());
    if (!parsed.ok) {
      return { ok: false, message: 'Unexpected response from server.' };
    }

    return { ok: true, user: parsed.value.user };
  } catch {
    return { ok: false, message: 'Network error. Please check your connection and try again.' };
  }
}
