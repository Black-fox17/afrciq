import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { TransitionProvider } from '@/components/motion/page-transition';
import './globals.css';

export const metadata: Metadata = {
  title: 'Africiq — Find Your Career. Own Your Direction.',
  description:
    'Career clarity, structured professional identity, and curated opportunities for Africa’s rising talent.',
  icons: {
    icon: '/icon.svg',
  },
};

interface RootLayoutProps {
  readonly children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-sand text-ink antialiased">
        <TransitionProvider>{children}</TransitionProvider>
      </body>
    </html>
  );
}
