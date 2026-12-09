import Link from 'next/link';
import { AfrciqMark } from '@/components/brand/afrciq-mark';

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-sand px-5 text-center text-ink">
      <AfrciqMark size={44} variant="forest" />
      <p className="mt-6 font-mono text-xs font-semibold tracking-wider text-ember uppercase">
        404
      </p>
      <h1 className="mt-2 text-2xl font-bold tracking-tight text-forest">Page not found</h1>
      <Link
        href="/"
        className="mt-6 inline-flex items-center rounded-full bg-ember px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-ember-hover"
      >
        Back to Africiq
      </Link>
    </main>
  );
}
