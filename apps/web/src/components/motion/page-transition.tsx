'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from 'react';

interface TransitionContextValue {
  readonly navigate: (href: string) => void;
}

const TransitionContext = createContext<TransitionContextValue | null>(null);

interface TransitionProviderProps {
  readonly children: ReactNode;
}

const EXIT_DURATION_MS = 180;

export function TransitionProvider({ children }: TransitionProviderProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<'idle' | 'exiting' | 'entering'>('entering');
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setPhase('entering');
    const id = setTimeout(() => {
      setPhase('idle');
    }, 520);

    return () => {
      clearTimeout(id);
    };
  }, [pathname]);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const navigate = useCallback(
    (href: string) => {
      if (href === pathname) {
        return;
      }

      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }

      setPhase('exiting');
      timerRef.current = setTimeout(() => {
        router.push(href);
      }, EXIT_DURATION_MS);
    },
    [pathname, router],
  );

  const phaseClass =
    phase === 'exiting'
      ? 'opacity-0 -translate-y-2 scale-[0.99] transition-all duration-200 ease-in'
      : phase === 'entering'
        ? 'animate-page-enter'
        : 'opacity-100 translate-y-0 scale-100 transition-all duration-300 ease-out';

  return (
    <TransitionContext.Provider value={{ navigate }}>
      <div className={phaseClass}>{children}</div>
    </TransitionContext.Provider>
  );
}

interface TransitionLinkProps {
  readonly href: string;
  readonly className?: string;
  readonly onClick?: () => void;
  readonly children: ReactNode;
}

export function TransitionLink({
  href,
  className,
  onClick,
  children,
}: TransitionLinkProps) {
  const ctx = useContext(TransitionContext);

  function handleClick(event: MouseEvent<HTMLAnchorElement>): void {
    onClick?.();

    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }

    if (ctx && href.startsWith('/') && !href.startsWith('/#')) {
      event.preventDefault();
      ctx.navigate(href);
    }
  }

  return (
    <Link href={href} className={className} onClick={handleClick}>
      {children}
    </Link>
  );
}
