import type { ReactNode } from 'react';
import { cn } from '@/lib';
import {
  HIGHLIGHT_PANEL_SUBTLE,
  useHighlightPanelTone,
} from './highlight-panel-context';

type HighlightPanelHintProps = {
  className?: string;
  children: ReactNode;
};

export const HighlightPanelHint = ({
  className,
  children,
}: HighlightPanelHintProps) => {
  const tone = useHighlightPanelTone();

  return (
    <span
      className={cn(
        'text-xs md:text-[13px]',
        HIGHLIGHT_PANEL_SUBTLE[tone],
        className,
      )}
    >
      {children}
    </span>
  );
};
