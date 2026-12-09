import Link from 'next/link';
import type { ReactNode } from 'react';
import { AfrciqMark } from '@/components/brand/afrciq-mark';

interface AuthShellProps {
  readonly title: string;
  readonly subtitle: string;
  readonly footerText: string;
  readonly footerLinkLabel: string;
  readonly footerLinkHref: string;
  readonly children: ReactNode;
}

export function AuthShell({
  title,
  subtitle,
  footerText,
  footerLinkLabel,
  footerLinkHref,
  children,
}: AuthShellProps) {
  return (
    <div className="flex min-h-screen flex-col justify-between bg-sand bg-dot-sand px-5 py-8 sm:px-8">
      <header className="mx-auto flex w-full max-w-md items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 focus:outline-none">
          <AfrciqMark size={30} variant="forest" />
          <span className="text-base font-bold tracking-tight text-forest">Africiq</span>
        </Link>
        <Link href="/" className="text-xs font-medium text-ink-muted hover:text-forest">
          Back home
        </Link>
      </header>

      <main className="mx-auto my-10 w-full max-w-md">
        <div className="rounded-3xl border border-border bg-surface p-6 shadow-[0_18px_48px_-20px_rgba(20,51,43,0.16)] sm:p-8">
          <h1 className="text-2xl font-bold tracking-[-0.03em] text-forest sm:text-3xl">
            {title}
          </h1>
          <p className="mt-2 text-sm text-ink-muted">{subtitle}</p>

          <div className="mt-7">{children}</div>
        </div>

        <p className="mt-6 text-center text-sm text-ink-muted">
          {footerText}{' '}
          <Link href={footerLinkHref} className="font-semibold text-ember hover:text-ember-hover">
            {footerLinkLabel}
          </Link>
        </p>
      </main>

      <footer className="mx-auto w-full max-w-md text-center text-xs text-ink-subtle">
        Africiq · By Job Up Career Consulting
      </footer>
    </div>
  );
}
