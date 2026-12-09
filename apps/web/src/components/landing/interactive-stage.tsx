'use client';

import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, MapPin, Sparkles } from 'lucide-react';
import type { OpportunityType } from '@afrciq/contracts';
import {
  CURATED_ROLES,
  PERSONA_OPTIONS,
  type CareerTrackFilter,
  type PersonaOption,
} from './landing-data';

type StageKey = 'clarity' | 'identity' | 'direction';

interface StageTab {
  readonly key: StageKey;
  readonly index: string;
  readonly label: string;
  readonly caption: string;
}

const STAGE_TABS: readonly StageTab[] = [
  {
    key: 'clarity',
    index: '01',
    label: 'Clarity',
    caption: 'Top 2–3 paths in 4 minutes',
  },
  {
    key: 'identity',
    index: '02',
    label: 'Identity',
    caption: 'One structured profile',
  },
  {
    key: 'direction',
    index: '03',
    label: 'Direction',
    caption: 'Curated African roles',
  },
];

const TRACK_FILTERS: readonly CareerTrackFilter[] = [
  'All',
  'Product',
  'Engineering',
  'Data',
  'Operations',
];

function formatRoleType(type: OpportunityType): string {
  switch (type) {
    case 'ENTRY_LEVEL':
      return 'Entry-Level';
    case 'INTERNSHIP':
      return 'Internship';
    case 'JOB':
      return 'Full-Time';
  }
}

export function InteractiveStage() {
  const [activeStage, setActiveStage] = useState<StageKey>('clarity');
  const [personaId, setPersonaId] = useState<PersonaOption['id']>('student');
  const [trackFilter, setTrackFilter] = useState<CareerTrackFilter>('All');

  useEffect(() => {
    function handleSelectStage(event: Event): void {
      if (event instanceof CustomEvent) {
        const detail = event.detail;
        if (detail === 'clarity' || detail === 'identity' || detail === 'direction') {
          setActiveStage(detail);
        }
      }
    }

    if (window.location.hash === '#opportunities') {
      setActiveStage('direction');
    }

    window.addEventListener('africiq:select-stage', handleSelectStage);
    return () => {
      window.removeEventListener('africiq:select-stage', handleSelectStage);
    };
  }, []);

  const activePersona =
    PERSONA_OPTIONS.find((item) => item.id === personaId) ?? PERSONA_OPTIONS[0];

  const visibleRoles =
    trackFilter === 'All'
      ? CURATED_ROLES
      : CURATED_ROLES.filter((role) => role.track === trackFilter);

  return (
    <div className="overflow-hidden rounded-[1.75rem] bg-forest p-4 text-sand shadow-[0_24px_64px_-20px_rgba(20,51,43,0.35)] sm:rounded-[2rem] sm:p-8 lg:p-12">
      <div className="grid grid-cols-1 items-center gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left selector: 3-col segmented control on mobile, vertical rail on desktop */}
        <div className="lg:col-span-4">
          <h2 className="px-1 text-2xl font-bold tracking-[-0.03em] text-sand sm:text-3xl lg:px-0 lg:text-4xl">
            Three steps.
            <br />
            <span className="text-sand/50">Zero guesswork.</span>
          </h2>

          <div
            className="mt-5 grid grid-cols-3 gap-1.5 rounded-2xl bg-white/[0.06] p-1.5 sm:mt-7 lg:mt-8 lg:flex lg:flex-col lg:gap-3 lg:bg-transparent lg:p-0"
            role="tablist"
            aria-label="Africiq experience stages"
          >
            {STAGE_TABS.map((tab) => {
              const isSelected = tab.key === activeStage;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActiveStage(tab.key);
                  }}
                  className={`group flex flex-col items-center justify-center gap-0.5 rounded-xl px-2 py-2.5 text-center transition-all lg:w-full lg:flex-row lg:items-center lg:justify-start lg:gap-4 lg:rounded-2xl lg:px-4 lg:py-3.5 lg:text-left ${
                    isSelected
                      ? 'bg-sand text-forest shadow-md'
                      : 'text-sand/70 hover:bg-white/[0.08] hover:text-sand lg:bg-white/[0.04]'
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] font-medium lg:text-xs ${
                      isSelected ? 'text-ember' : 'text-sand/40'
                    }`}
                  >
                    {tab.index}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold sm:text-sm">{tab.label}</p>
                    <p
                      className={`hidden text-xs lg:block ${
                        isSelected ? 'text-forest/70' : 'text-sand/45'
                      }`}
                    >
                      {tab.caption}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right visual product stage */}
        <div className="lg:col-span-8">
          <div
            key={activeStage}
            className="animate-stage-swap rounded-2xl bg-sand p-4 text-ink shadow-xl sm:rounded-3xl sm:p-7"
          >
            {activeStage === 'clarity' && activePersona && (
              <div>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-2 text-sm font-semibold text-forest">
                    <Sparkles className="h-4 w-4 shrink-0 text-ember" aria-hidden="true" />
                    <span>Your Career Matches</span>
                  </div>
                  <div className="grid grid-cols-3 gap-1 rounded-full bg-sand-deep p-1 sm:inline-flex">
                    {PERSONA_OPTIONS.map((persona) => {
                      const active = persona.id === activePersona.id;
                      return (
                        <button
                          key={persona.id}
                          type="button"
                          onClick={() => {
                            setPersonaId(persona.id);
                          }}
                          className={`truncate rounded-full px-2.5 py-1.5 text-[11px] font-medium transition-colors sm:px-3 sm:py-1 sm:text-xs ${
                            active
                              ? 'bg-forest text-sand'
                              : 'text-ink-muted hover:text-forest'
                          }`}
                        >
                          {persona.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-5 space-y-3 sm:mt-6 sm:space-y-4">
                  {activePersona.matches.map((match, idx) => (
                    <div
                      key={match.title}
                      className="rounded-2xl border border-border bg-surface p-3.5 sm:p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                          <span
                            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-semibold sm:h-7 sm:w-7 sm:text-xs ${
                              idx === 0
                                ? 'bg-ember text-white'
                                : 'bg-sand-deep text-forest'
                            }`}
                          >
                            0{idx + 1}
                          </span>
                          <span className="truncate text-sm font-semibold text-forest sm:text-base">
                            {match.title}
                          </span>
                        </div>
                        <span className="shrink-0 font-mono text-xs font-semibold text-ember sm:text-sm">
                          {match.matchPercent}%
                        </span>
                      </div>
                      <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-sand-deep">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            idx === 0 ? 'bg-ember' : idx === 1 ? 'bg-ochre' : 'bg-forest/50'
                          }`}
                          style={{ width: `${match.matchPercent}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeStage === 'identity' && (
              <div className="rounded-2xl border border-border bg-surface p-4 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-forest text-base font-bold text-ochre sm:h-14 sm:w-14 sm:text-lg">
                      AO
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-forest sm:text-base">
                        Amara Okafor
                      </p>
                      <p className="truncate text-xs text-ink-muted">Lagos · Early-Career</p>
                    </div>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-sage px-3 py-1 text-xs font-semibold text-forest">
                    <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    Path Locked
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-2.5 sm:mt-6 sm:grid-cols-2 sm:gap-3">
                  <div className="rounded-xl bg-sand p-3.5 sm:p-4">
                    <p className="text-[11px] font-medium tracking-wide text-ink-subtle uppercase">
                      Selected Track
                    </p>
                    <p className="mt-1 text-sm font-semibold text-forest">Product Strategy</p>
                  </div>
                  <div className="rounded-xl bg-sand p-3.5 sm:p-4">
                    <p className="text-[11px] font-medium tracking-wide text-ink-subtle uppercase">
                      Readiness
                    </p>
                    <p className="mt-1 text-sm font-semibold text-ember">Entry-Level Ready</p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5 sm:mt-5 sm:gap-2">
                  {['User Research', 'SQL', 'Product Specs', 'Market Sizing', 'Roadmapping'].map(
                    (skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-border bg-sand px-3 py-1 text-xs font-medium text-forest"
                      >
                        {skill}
                      </span>
                    ),
                  )}
                </div>
              </div>
            )}

            {activeStage === 'direction' && (
              <div>
                <div className="flex flex-wrap gap-1.5">
                  {TRACK_FILTERS.map((track) => {
                    const active = track === trackFilter;
                    return (
                      <button
                        key={track}
                        type="button"
                        onClick={() => {
                          setTrackFilter(track);
                        }}
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors sm:px-3.5 ${
                          active
                            ? 'bg-ember text-white'
                            : 'bg-surface text-ink-muted hover:text-forest'
                        }`}
                      >
                        {track}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-4 space-y-2.5">
                  {visibleRoles.map((role) => (
                    <div
                      key={role.id}
                      className="group flex items-center justify-between gap-3 rounded-2xl border border-border bg-surface px-3.5 py-3 transition-colors hover:border-ember/50 sm:px-4 sm:py-3.5"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-forest">{role.role}</p>
                        <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-xs text-ink-muted">
                          <span className="font-medium text-ink">{role.company}</span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3 w-3 shrink-0 text-ember" aria-hidden="true" />
                            {role.city}
                          </span>
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center gap-2.5">
                        <span className="hidden rounded-full bg-sand-deep px-2.5 py-1 text-[11px] font-medium text-forest sm:inline-block">
                          {formatRoleType(role.type)}
                        </span>
                        <a
                          href="#start"
                          aria-label={`Explore ${role.role} at ${role.company}`}
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sand text-forest transition-colors group-hover:bg-ember group-hover:text-white"
                        >
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
