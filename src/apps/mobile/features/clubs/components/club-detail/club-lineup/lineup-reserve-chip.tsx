import type { DepthCandidate } from '@/features/season/squads';
import { cn, getOverallRatingIndicatorClassName } from '@/lib';

type LineupReserveChipProps = {
  rank: number;
  reserve: DepthCandidate;
};

export const LineupReserveChip = ({
  rank,
  reserve,
}: LineupReserveChipProps) => (
  <span
    className={
      'flex h-7.5 min-w-0 items-center gap-1.25 rounded-lg bg-background pr-1 pl-1.75'
    }
  >
    <span
      className={
        'shrink-0 font-mono font-semibold text-[10px] text-muted-foreground'
      }
    >
      {`${rank}º`}
    </span>
    <span className={'min-w-0 flex-1 truncate font-medium text-xs'}>
      {reserve.player.name}
    </span>
    {!reserve.isNatural && (
      <span
        className={'shrink-0 font-mono font-semibold text-[9px] text-warning'}
      >
        {'IMP'}
      </span>
    )}
    <span
      className={cn(
        'grid h-4.5 min-w-5.5 shrink-0 place-items-center rounded-[5px] px-0.5 font-display font-extrabold text-accent-foreground text-xs leading-none',
        getOverallRatingIndicatorClassName(reserve.overall),
      )}
    >
      {reserve.overall}
    </span>
  </span>
);
