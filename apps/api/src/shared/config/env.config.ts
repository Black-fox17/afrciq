import { z } from 'zod';
import { parseWithSchema } from '@afrciq/contracts';

const ApiEnvSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  API_HOST: z.string().min(1).default('127.0.0.1'),
  API_PORT: z.coerce.number().int().min(1).max(65535).default(4000),
  API_CORS_ORIGIN: z.string().url().default('http://127.0.0.1:3000'),
  DATABASE_URL: z.string().min(1).optional(),
  DATABASE_POOL_MAX: z.coerce.number().int().min(1).max(100).default(20),
  DATABASE_SSL: z
    .enum(['true', 'false'])
    .default('false')
    .transform((value) => value === 'true'),
  RATE_LIMIT_MAX: z.coerce.number().int().min(1).default(100),
  RATE_LIMIT_WINDOW_MS: z.coerce.number().int().min(1000).default(60_000),
  SESSION_TTL_SECONDS: z.coerce.number().int().min(300).max(2_592_000).default(604_800),
});

export type ApiEnvConfig = z.infer<typeof ApiEnvSchema>;

export function loadApiEnvConfig(): ApiEnvConfig {
  const result = parseWithSchema(ApiEnvSchema, process.env);
  if (!result.ok) {
    const details = result.error.fields.map((field) => `${field.path}: ${field.message}`).join('; ');
    throw new Error(`Invalid API environment configuration: ${details}`);
  }
  return result.value;
}
