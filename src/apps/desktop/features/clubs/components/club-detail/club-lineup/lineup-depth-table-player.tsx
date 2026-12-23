import type { RosterPlayer } from '@/features/season/squads';
import { cn, getOverallRatingIndicatorClassName } from '@/lib';

type LineupDepthTablePlayerProps = {
  player: RosterPlayer;
  overall: number;
  isImprovised?: boolean;
};

// Conteúdo de uma célula do mapa de profundidade: overall na vaga + nome.
export const LineupDepthTablePlayer = ({
  player,
  overall,
  isImprovised = false,
}: LineupDepthTablePlayerProps) => (
  <span className={'flex min-w-0 items-center gap-2.5'}>
    <span
      className={cn(
        'grid h-5.5 min-w-7.5 shrink-0 place-items-center rounded-md px-1 font-display font-extrabold text-[15px] text-accent-foreground leading-none',
        getOverallRatingIndicatorClassName(overall),
      )}
    >
      {overall}
    </span>
    <span className={'truncate'}>{player.name}</span>
    {isImprovised && (
      <span
        className={
          'inline-flex h-4.5 shrink-0 items-center rounded-full bg-warning-surface px-1.5 font-mono font-semibold text-[10px] text-warning'
        }
      >
        {'IMP'}
      </span>
    )}
  </span>
);
