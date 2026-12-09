'use client';

import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { LoginRequestSchema, parseWithSchema } from '@afrciq/contracts';
import { AuthShell } from '@/components/auth/auth-shell';
import { getApiGateway } from '@/lib/api-gateway';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    setErrorMessage(null);

    const parsed = parseWithSchema(LoginRequestSchema, {
      email,
      password,
    });

    if (!parsed.ok) {
      setErrorMessage(parsed.error.fields[0]?.message ?? parsed.error.message);
      return;
    }

    setSubmitting(true);
    const result = await getApiGateway().login(parsed.value);
    setSubmitting(false);

    if (!result.ok) {
      setErrorMessage(result.message);
      return;
    }

    router.push('/assessment');
  }

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to continue your career journey."
      footerText="New to Africiq?"
      footerLinkLabel="Create an account"
      footerLinkHref="/signup"
    >
      <form onSubmit={(event) => void handleSubmit(event)} className="space-y-4" noValidate>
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
            className="mt-1.5 w-full rounded-xl border border-border bg-sand/60 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle transition-colors focus:border-ember focus:bg-surface focus:outline-none"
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
            autoComplete="current-password"
            required
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
            }}
            placeholder="Enter your password"
            className="mt-1.5 w-full rounded-xl border border-border bg-sand/60 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle transition-colors focus:border-ember focus:bg-surface focus:outline-none"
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
          className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ember px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_-8px_rgba(224,90,43,0.6)] transition-all hover:bg-ember-hover active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? 'Signing in...' : 'Sign in'}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </form>
    </AuthShell>
  );
}
