export interface ValidationFieldError {
  readonly path: string;
  readonly message: string;
}

export type DomainError =
  | {
      readonly code: 'VALIDATION_ERROR';
      readonly message: string;
      readonly fields: readonly ValidationFieldError[];
    }
  | {
      readonly code: 'NOT_FOUND';
      readonly resource: string;
      readonly message: string;
    }
  | {
      readonly code: 'UNAUTHORIZED';
      readonly message: string;
    }
  | {
      readonly code: 'FORBIDDEN';
      readonly message: string;
    }
  | {
      readonly code: 'CONFLICT';
      readonly message: string;
    }
  | {
      readonly code: 'INTERNAL_ERROR';
      readonly message: string;
    };

export type Result<TValue, TError extends DomainError = DomainError> =
  | { readonly ok: true; readonly value: TValue }
  | { readonly ok: false; readonly error: TError };

export function ok<TValue>(value: TValue): Result<TValue, never> {
  return { ok: true, value };
}

export function err<TError extends DomainError>(error: TError): Result<never, TError> {
  return { ok: false, error };
}
