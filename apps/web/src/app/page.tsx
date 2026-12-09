import { ArrowRight, Check, Compass, MapPin, Sparkles } from 'lucide-react';
import { AfrciqMark } from '@/components/brand/afrciq-mark';
import { InteractiveStage } from '@/components/landing/interactive-stage';
import { Navbar } from '@/components/landing/navbar';
import { TransitionLink } from '@/components/motion/page-transition';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-sand text-ink">
      <Navbar />

      <main>
        {/* Spatial Visual-First Hero */}
        <section className="relative overflow-hidden bg-dot-sand">
          {/* Subtle warm radial sunlight behind headline */}
          <div
            className="pointer-events-none absolute top-1/2 left-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(244,185,66,0.16)_0%,rgba(224,90,43,0.07)_42%,transparent_70%)]"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-6xl px-5 pt-14 pb-20 sm:px-8 sm:pt-20 sm:pb-28">
            {/* Floating Tactile Visual Artifacts — Desktop Frame */}
            <div
              className="pointer-events-none hidden lg:block"
              aria-hidden="true"
            >
              {/* Top-Left: Match Card */}
              <div className="absolute top-12 left-6 w-56 -rotate-3 rounded-2xl border border-border bg-surface p-4 shadow-[0_14px_34px_-12px_rgba(20,51,43,0.14)]">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-ochre-soft text-ember">
                    <Sparkles className="h-4 w-4" />
                  </span>
                  <span className="font-mono text-xs font-bold text-ember">94% match</span>
                </div>
                <p className="mt-3 text-sm font-bold text-forest">Product Strategy</p>
                <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-sand-deep">
                  <div className="h-full w-[94%] rounded-full bg-ember" />
                </div>
              </div>

              {/* Top-Right: Curated Role Card */}
              <div className="absolute top-14 right-6 w-56 rotate-3 rounded-2xl border border-border bg-surface p-4 shadow-[0_14px_34px_-12px_rgba(20,51,43,0.14)]">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-forest">Paystack</span>
                  <span className="rounded-full bg-sage px-2 py-0.5 text-[10px] font-semibold text-forest">
                    Curated
                  </span>
                </div>
                <p className="mt-2 text-sm font-bold text-ink">Associate Product Analyst</p>
                <p className="mt-1.5 inline-flex items-center gap-1 text-xs text-ink-muted">
                  <MapPin className="h-3 w-3 text-ember" />
                  Lagos · Hybrid
                </p>
              </div>

              {/* Bottom-Left: Journey Progress Card */}
              <div className="absolute bottom-14 left-12 w-52 rotate-2 rounded-2xl border border-border bg-forest p-4 text-sand shadow-[0_16px_36px_-12px_rgba(20,51,43,0.3)]">
                <div className="flex items-center gap-2 text-xs font-medium text-ochre">
                  <Compass className="h-3.5 w-3.5" />
                  <span>Your path</span>
                </div>
                <div className="mt-3 space-y-2 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-ember text-white">
                      <Check className="h-2.5 w-2.5" />
                    </span>
                    <span className="font-medium">Clarity</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-ember text-white">
                      <Check className="h-2.5 w-2.5" />
                    </span>
                    <span className="font-medium">Identity</span>
                  </div>
                  <div className="flex items-center gap-2 text-sand/60">
                    <span className="h-4 w-4 rounded-full border border-sand/30" />
                    <span>Direction</span>
                  </div>
                </div>
              </div>

              {/* Bottom-Right: Skill Signal Card */}
              <div className="absolute right-12 bottom-16 w-52 -rotate-2 rounded-2xl border border-border bg-ochre-soft/90 p-4 shadow-[0_14px_34px_-12px_rgba(20,51,43,0.12)]">
                <p className="text-xs font-semibold text-forest">Core Strengths</p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  <span className="rounded-full bg-surface px-2.5 py-1 text-[11px] font-semibold text-forest">
                    Analytics
                  </span>
                  <span className="rounded-full bg-surface px-2.5 py-1 text-[11px] font-semibold text-forest">
                    Strategy
                  </span>
                  <span className="rounded-full bg-ember px-2.5 py-1 text-[11px] font-semibold text-white">
                    Execution
                  </span>
                </div>
              </div>
            </div>

            {/* Clean Centerpiece */}
            <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
              <div className="rounded-3xl border border-border bg-surface p-3 shadow-[0_12px_30px_-10px_rgba(20,51,43,0.16)]">
                <AfrciqMark size={48} variant="forest" />
              </div>

              <h1 className="mt-8 text-5xl leading-[1.03] font-extrabold tracking-[-0.04em] text-forest sm:text-6xl lg:text-[4.5rem]">
                Find your career.
                <br />
                <span className="text-ink-subtle">Own your </span>
                <span className="text-ember">direction.</span>
              </h1>

              <p className="mt-6 max-w-md text-base leading-relaxed text-ink-muted sm:text-lg">
                Career clarity, structured identity, and curated opportunities for Africa’s next
                generation.
              </p>

              <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
                <TransitionLink
                  href="/signup"
                  className="inline-flex items-center gap-2 rounded-full bg-ember px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_28px_-8px_rgba(224,90,43,0.6)] transition-all hover:-translate-y-0.5 hover:bg-ember-hover active:scale-[0.97]"
                >
                  Start free assessment
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </TransitionLink>
                <a
                  href="#experience"
                  className="rounded-full border border-border-strong bg-surface px-6 py-3.5 text-sm font-semibold text-forest transition-colors hover:border-forest"
                >
                  See how it works
                </a>
              </div>
            </div>

            {/* Mobile visual snapshot strip */}
            <div className="mt-12 grid grid-cols-2 gap-3 lg:hidden">
              <div className="rounded-2xl border border-border bg-surface p-4 shadow-sm">
                <span className="font-mono text-xs font-bold text-ember">94% match</span>
                <p className="mt-1.5 text-sm font-bold text-forest">Product Strategy</p>
                <div className="mt-2 h-1.5 w-full rounded-full bg-sand-deep">
                  <div className="h-full w-[94%] rounded-full bg-ember" />
                </div>
              </div>
              <div className="rounded-2xl border border-border bg-forest p-4 text-sand shadow-sm">
                <span className="text-[11px] font-semibold text-ochre">Curated</span>
                <p className="mt-1.5 text-sm font-bold">Paystack · Lagos</p>
                <p className="mt-0.5 text-xs text-sand/70">Entry-Level</p>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Product Experience Stage */}
        <section
          id="experience"
          className="mx-auto max-w-6xl scroll-mt-20 px-5 py-12 sm:px-8 sm:py-16"
        >
          <div id="opportunities" className="scroll-mt-20">
            <InteractiveStage />
          </div>
        </section>

        {/* Warm Radiant Closing CTA (Nixtio warmth inspiration) */}
        <section id="start" className="mx-auto max-w-6xl px-5 pt-4 pb-20 sm:px-8 sm:pb-24">
          <div className="relative overflow-hidden rounded-[2rem] bg-[linear-gradient(135deg,#E05A2B_0%,#D96B27_52%,#E89B35_100%)] px-6 py-16 text-center text-white shadow-[0_24px_60px_-20px_rgba(224,90,43,0.5)] sm:px-12 sm:py-20">
            <h2 className="text-4xl font-extrabold tracking-[-0.035em] sm:text-5xl">
              Ready for clarity?
            </h2>
            <p className="mx-auto mt-4 max-w-md text-base text-white/90">
              Take the 4-minute assessment and unlock your top career paths.
            </p>
            <div className="mt-8">
              <TransitionLink
                href="/signup"
                className="inline-flex items-center gap-2 rounded-full bg-forest px-7 py-3.5 text-sm font-semibold text-sand shadow-lg transition-all hover:-translate-y-0.5 hover:bg-forest-soft active:scale-[0.97]"
              >
                Create free account
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </TransitionLink>
            </div>
          </div>
        </section>
      </main>

      {/* Clean Single-Row Footer */}
      <footer className="border-t border-border bg-sand">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row sm:px-8">
          <div className="flex items-center gap-2.5">
            <AfrciqMark size={24} variant="forest" />
            <span className="text-sm font-bold text-forest">Africiq</span>
            <span className="text-xs text-ink-subtle">· By Job Up Career Consulting</span>
          </div>

          <div className="flex items-center gap-6 text-xs font-medium text-ink-muted">
            <a href="#experience" className="hover:text-forest">
              Clarity
            </a>
            <a href="#opportunities" className="hover:text-forest">
              Opportunities
            </a>
            <a href="#start" className="hover:text-forest">
              Get started
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
