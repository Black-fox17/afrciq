import { describe, expect, it } from 'vitest';
import {
  DomainEventSchemas,
  parseWithSchema,
  UserIdSchema,
} from './index.js';

describe('@afrciq/contracts', () => {
  it('parses a valid UserId branded type without casts', () => {
    const raw = '550e8400-e29b-41d4-a716-446655440000';
    const result = parseWithSchema(UserIdSchema, raw);
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value).toBe(raw);
    }
  });

  it('rejects invalid UUID input with a structured VALIDATION_ERROR', () => {
    const result = parseWithSchema(UserIdSchema, 'not-a-uuid');
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.error.code).toBe('VALIDATION_ERROR');
      expect(result.error.fields.length).toBeGreaterThan(0);
    }
  });

  it('validates user.registered domain event payload', () => {
    const result = parseWithSchema(DomainEventSchemas['user.registered'], {
      userId: '550e8400-e29b-41d4-a716-446655440000',
      role: 'USER',
      registeredAt: '2026-12-05T12:00:00.000Z',
    });
    expect(result.ok).toBe(true);
  });
});
