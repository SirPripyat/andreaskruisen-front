import type { ComponentProps } from 'react';
import { cn } from '@/lib';
import {
  HIGHLIGHT_PANEL_SUBTLE,
  useHighlightPanelTone,
} from './highlight-panel-context';
import { HighlightPanelTeam } from './highlight-panel-team';

type HighlightPanelMatchupProps = {
  home: ComponentProps<typeof HighlightPanelTeam>['team'];
  // null = folga (bye).
  away: ComponentProps<typeof HighlightPanelTeam>['team'] | null;
};

export const HighlightPanelMatchup = ({
  home,
  away,
}: HighlightPanelMatchupProps) => {
  const subtle = HIGHLIGHT_PANEL_SUBTLE[useHighlightPanelTone()];

  return (
    <div className={'flex flex-1 items-center justify-center gap-3'}>
      <HighlightPanelTeam team={home} />
      <span
        className={cn(
          'shrink-0 font-bold font-display text-xl md:text-[28px]',
          subtle,
        )}
      >
        {'VS'}
      </span>
      {away ? (
        <HighlightPanelTeam team={away} />
      ) : (
        <div
          className={cn(
            'flex min-w-0 flex-1 justify-center font-display font-extrabold text-xl uppercase md:text-[22px]',
            subtle,
          )}
        >
          {'Folga'}
        </div>
      )}
    </div>
  );
};
