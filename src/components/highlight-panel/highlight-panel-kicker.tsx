import type { ReactNode } from 'react';
import { cn } from '@/lib';
import {
  HIGHLIGHT_PANEL_SUBTLE,
  useHighlightPanelTone,
} from './highlight-panel-context';

type HighlightPanelKickerProps = {
  // Kicker em cor cheia (padrão: cor secundária do tom).
  strong?: boolean;
  children: ReactNode;
};

export const HighlightPanelKicker = ({
  strong = false,
  children,
}: HighlightPanelKickerProps) => {
  const tone = useHighlightPanelTone();

  return (
    <span
      className={cn(
        'font-mono font-semibold text-[11px] uppercase tracking-[0.12em]',
        !strong && HIGHLIGHT_PANEL_SUBTLE[tone],
      )}
    >
      {children}
    </span>
  );
};
