import { CheckIcon } from 'lucide-react';
import { OverallChip } from '@/apps/desktop/features/players/components';
import { Button } from '@/components/ui';
import type { RosterPlayer } from '@/features/season/squads';
import { cn } from '@/lib';
import { TradePlayerIdentity } from './trade-player-identity';

type RosterPlayerRowProps = {
  player: RosterPlayer;
  selected: boolean;
  onToggle: () => void;
};

export const RosterPlayerRow = ({
  player,
  selected,
  onToggle,
}: RosterPlayerRowProps) => (
  <Button
    variant={'unstyled'}
    type={'button'}
    aria-pressed={selected}
    onClick={onToggle}
    className={cn(
      'flex h-15 w-full shrink-0 items-center gap-2.5 rounded-[10px] border px-2 transition-colors focus-visible:border-ring focus-visible:outline-none',
      selected
        ? 'border-accent bg-accent-surface hover:bg-accent/15'
        : 'border-transparent hover:border-border-strong hover:bg-muted',
    )}
  >
    <TradePlayerIdentity player={player} />
    {selected && (
      <span
        aria-hidden={'true'}
        className={
          'grid size-5 shrink-0 place-items-center rounded-full bg-accent text-background'
        }
      >
        <CheckIcon className={'size-3'} />
      </span>
    )}
    <OverallChip rating={player.overallRating} />
  </Button>
);
