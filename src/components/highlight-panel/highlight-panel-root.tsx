import type { ReactNode } from 'react';
import { cn } from '@/lib';
import {
  HighlightPanelContext,
  type HighlightPanelTone,
} from './highlight-panel-context';

type HighlightPanelRootProps = {
  tone?: HighlightPanelTone;
  centered?: boolean;
  className?: string;
  'aria-label'?: string;
  children: ReactNode;
};

const TONES: Record<HighlightPanelTone, string> = {
  accent: 'bg-accent text-white',
  neutral: 'bg-muted',
  gold: 'bg-value text-accent-foreground',
};

export const HighlightPanelRoot = ({
  tone = 'accent',
  centered = false,
  className,
  children,
  ...props
}: HighlightPanelRootProps) => (
  <HighlightPanelContext value={tone}>
    <section
      {...props}
      className={cn(
        'flex min-h-56 flex-col gap-5 p-5 md:min-h-64 md:p-8',
        TONES[tone],
        centered && 'items-center justify-center text-center',
        className,
      )}
    >
      {children}
    </section>
  </HighlightPanelContext>
);
