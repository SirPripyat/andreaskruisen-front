import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib';
import {
  HIGHLIGHT_PANEL_SUBTLE,
  useHighlightPanelTone,
} from './highlight-panel-context';

type HighlightPanelIconProps = {
  icon: LucideIcon;
  // Ícone em cor cheia (padrão: cor secundária do tom).
  strong?: boolean;
};

export const HighlightPanelIcon = ({
  icon: Icon,
  strong = false,
}: HighlightPanelIconProps) => {
  const tone = useHighlightPanelTone();

  return (
    <Icon
      className={cn('size-8', !strong && HIGHLIGHT_PANEL_SUBTLE[tone])}
      strokeWidth={1.75}
    />
  );
};
