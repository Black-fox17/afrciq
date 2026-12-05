import type { ZodType, ZodTypeDef } from 'zod';
import { err, ok, type DomainError, type Result } from './result.js';

/**
 * Sole authorized system boundary parser.
 * Converts untrusted external input into a strictly validated domain type.
 * The `unknown` type is intentionally confined to this single file.
 */
export function parseWithSchema<TOutput>(
  schema: ZodType<TOutput, ZodTypeDef, unknown>,
  rawInput: unknown,
): Result<TOutput, Extract<DomainError, { readonly code: 'VALIDATION_ERROR' }>> {
  const parsed = schema.safeParse(rawInput);

  if (parsed.success) {
    return ok(parsed.data);
  }

  return err({
    code: 'VALIDATION_ERROR',
    message: 'Input validation failed.',
    fields: parsed.error.issues.map((issue) => ({
      path: issue.path.join('.'),
      message: issue.message,
    })),
  });
}
