'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AfrciqMark } from '@/components/brand/afrciq-mark';

interface NavLinkItem {
  readonly label: string;
  readonly href: string;
}

const NAV_LINKS: readonly NavLinkItem[] = [
  { label: 'Clarity', href: '#experience' },
  { label: 'Opportunities', href: '#opportunities' },
  { label: 'Start', href: '#start' },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-sand/85 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#" className="flex items-center gap-2.5 focus:outline-none">
          <AfrciqMark size={32} variant="forest" />
          <span className="text-lg font-bold tracking-tight text-forest">Africiq</span>
        </a>

        <nav className="hidden items-center gap-9 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink-muted transition-colors hover:text-forest"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <Link
            href="/login"
            className="text-sm font-medium text-forest transition-colors hover:text-ember"
          >
            Sign in
          </Link>
          <Link
            href="/signup"
            className="rounded-full bg-ember px-5 py-2.5 text-sm font-semibold text-white shadow-[0_6px_20px_-6px_rgba(224,90,43,0.55)] transition-all hover:-translate-y-0.5 hover:bg-ember-hover active:scale-[0.98]"
          >
            Get started
          </Link>
        </div>

        <button
          type="button"
          onClick={() => {
            setMobileMenuOpen((prev) => !prev);
          }}
          className="inline-flex items-center justify-center rounded-full border border-border bg-surface p-2 text-forest md:hidden"
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-border bg-surface px-5 py-5 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => {
                  setMobileMenuOpen(false);
                }}
                className="py-1.5 text-sm font-medium text-ink-muted hover:text-forest"
              >
                {link.label}
              </a>
            ))}
            <Link
              href="/signup"
              onClick={() => {
                setMobileMenuOpen(false);
              }}
              className="mt-2 inline-flex items-center justify-center rounded-full bg-ember px-5 py-3 text-sm font-semibold text-white transition-transform active:scale-[0.98]"
            >
              Get started
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
