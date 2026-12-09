import type { ReactNode } from 'react';

interface TemplateProps {
  readonly children: ReactNode;
}

export default function Template({ children }: TemplateProps) {
  return <div className="animate-page-enter">{children}</div>;
}
