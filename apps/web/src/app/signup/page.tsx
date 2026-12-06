'use client';

import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SignupRequestSchema, parseWithSchema } from '@afrciq/contracts';
import { AuthShell } from '@/components/auth/auth-shell';
import { submitSignup } from '@/lib/auth-client';

export default function SignupPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [createdName, setCreatedName] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    setErrorMessage(null);

    const parsed = parseWithSchema(SignupRequestSchema, {
      fullName,
      email,
      password,
    });

    if (!parsed.ok) {
      setErrorMessage(parsed.error.fields[0]?.message ?? parsed.error.message);
      return;
    }

    setSubmitting(true);
    const result = await submitSignup(parsed.value);
    setSubmitting(false);

    if (!result.ok) {
      setErrorMessage(result.message);
      return;
    }

    setCreatedName(result.user.fullName);
  }

  return (
    <AuthShell
      title="Create your account"
      subtitle="Start your 4-minute career clarity assessment."
      footerText="Already have an account?"
      footerLinkLabel="Sign in"
      footerLinkHref="/login"
    >
      {createdName ? (
        <div className="rounded-2xl bg-sage/60 p-5 text-center">
          <CheckCircle2 className="mx-auto h-8 w-8 text-forest" aria-hidden="true" />
          <p className="mt-3 text-base font-bold text-forest">Welcome, {createdName}</p>
          <p className="mt-1 text-xs text-forest/80">
            Your account is ready. Career Clarity Assessment launches in Phase 2.
          </p>
        </div>
      ) : (
        <form onSubmit={(event) => void handleSubmit(event)} className="space-y-4" noValidate>
          <div>
            <label htmlFor="fullName" className="block text-xs font-semibold text-forest">
              Full name
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              autoComplete="name"
              required
              value={fullName}
              onChange={(event) => {
                setFullName(event.target.value);
              }}
              placeholder="Amara Okafor"
              className="mt-1.5 w-full rounded-xl border border-border bg-sand/60 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle focus:border-ember focus:bg-surface focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-xs font-semibold text-forest">
              Email address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
              }}
              placeholder="amara@example.com"
              className="mt-1.5 w-full rounded-xl border border-border bg-sand/60 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle focus:border-ember focus:bg-surface focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-xs font-semibold text-forest">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="new-password"
              required
              minLength={8}
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
              }}
              placeholder="At least 8 characters"
              className="mt-1.5 w-full rounded-xl border border-border bg-sand/60 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle focus:border-ember focus:bg-surface focus:outline-none"
            />
          </div>

          {errorMessage && (
            <p
              role="alert"
              className="rounded-xl bg-ember-soft px-3.5 py-2.5 text-xs font-medium text-ember-hover"
            >
              {errorMessage}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ember px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_-8px_rgba(224,90,43,0.6)] transition-all hover:bg-ember-hover disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? 'Creating account...' : 'Create free account'}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </form>
      )}
    </AuthShell>
  );
}
