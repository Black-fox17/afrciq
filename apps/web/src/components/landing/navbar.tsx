'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AfrciqMark } from '@/components/brand/afrciq-mark';
import { TransitionLink } from '@/components/motion/page-transition';

type TargetStage = 'clarity' | 'direction';

function scrollToExperienceStage(stage: TargetStage): void {
  window.dispatchEvent(
    new CustomEvent<TargetStage>('africiq:select-stage', { detail: stage }),
  );
  const el = document.getElementById('experience');
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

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
          <button
            type="button"
            onClick={() => {
              scrollToExperienceStage('clarity');
            }}
            className="cursor-pointer text-sm font-medium text-ink-muted transition-colors hover:text-forest"
          >
            Clarity
          </button>
          <button
            type="button"
            onClick={() => {
              scrollToExperienceStage('direction');
            }}
            className="cursor-pointer text-sm font-medium text-ink-muted transition-colors hover:text-forest"
          >
            Opportunities
          </button>
          <a
            href="#start"
            className="text-sm font-medium text-ink-muted transition-colors hover:text-forest"
          >
            Start
          </a>
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <TransitionLink
            href="/login"
            className="text-sm font-medium text-forest transition-colors hover:text-ember"
          >
            Sign in
          </TransitionLink>
          <TransitionLink
            href="/signup"
            className="rounded-full bg-ember px-5 py-2.5 text-sm font-semibold text-white shadow-[0_6px_20px_-6px_rgba(224,90,43,0.55)] transition-all hover:-translate-y-0.5 hover:bg-ember-hover active:scale-[0.97]"
          >
            Get started
          </TransitionLink>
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
        <div className="animate-stage-swap border-t border-border bg-surface px-5 py-5 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                scrollToExperienceStage('clarity');
              }}
              className="py-1.5 text-left text-sm font-medium text-ink-muted hover:text-forest"
            >
              Clarity
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                scrollToExperienceStage('direction');
              }}
              className="py-1.5 text-left text-sm font-medium text-ink-muted hover:text-forest"
            >
              Opportunities
            </button>
            <a
              href="#start"
              onClick={() => {
                setMobileMenuOpen(false);
              }}
              className="py-1.5 text-sm font-medium text-ink-muted hover:text-forest"
            >
              Start
            </a>
            <div className="mt-2 flex flex-col gap-2 border-t border-border pt-3">
              <TransitionLink
                href="/login"
                onClick={() => {
                  setMobileMenuOpen(false);
                }}
                className="inline-flex items-center justify-center rounded-full border border-border-strong px-5 py-2.5 text-sm font-semibold text-forest"
              >
                Sign in
              </TransitionLink>
              <TransitionLink
                href="/signup"
                onClick={() => {
                  setMobileMenuOpen(false);
                }}
                className="inline-flex items-center justify-center rounded-full bg-ember px-5 py-3 text-sm font-semibold text-white transition-transform active:scale-[0.98]"
              >
                Get started
              </TransitionLink>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
