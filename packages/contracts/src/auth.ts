import { z } from 'zod';
import { UserIdSchema } from './branded-id.js';
import { UserRoleSchema } from './events.js';

export const EmailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .email('Enter a valid email address.')
  .max(255, 'Email address is too long.');

export const PasswordSchema = z
  .string()
  .min(8, 'Password must be at least 8 characters.')
  .max(128, 'Password must be at most 128 characters.');

export const FullNameSchema = z
  .string()
  .trim()
  .min(2, 'Full name must be at least 2 characters.')
  .max(160, 'Full name is too long.');

export const SignupRequestSchema = z.object({
  fullName: FullNameSchema,
  email: EmailSchema,
  password: PasswordSchema,
});
export type SignupRequest = z.infer<typeof SignupRequestSchema>;

export const LoginRequestSchema = z.object({
  email: EmailSchema,
  password: z.string().min(1, 'Password is required.').max(128),
});
export type LoginRequest = z.infer<typeof LoginRequestSchema>;

export const AuthenticatedUserSchema = z.object({
  id: UserIdSchema,
  fullName: z.string(),
  email: z.string().email(),
  role: UserRoleSchema,
  createdAt: z.string().datetime(),
});
export type AuthenticatedUser = z.infer<typeof AuthenticatedUserSchema>;

export const AuthResponseSchema = z.object({
  user: AuthenticatedUserSchema,
});
export type AuthResponse = z.infer<typeof AuthResponseSchema>;

export const CsrfTokenResponseSchema = z.object({
  csrfToken: z.string().min(32),
});
export type CsrfTokenResponse = z.infer<typeof CsrfTokenResponseSchema>;

export const ApiErrorResponseSchema = z.object({
  message: z.string(),
});
export type ApiErrorResponse = z.infer<typeof ApiErrorResponseSchema>;
