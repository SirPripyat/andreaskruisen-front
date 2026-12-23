import type { DepthCandidate } from '@/features/season/squads';
import { cn, getOverallRatingIndicatorClassName } from '@/lib';

type LineupReserveChipProps = {
  rank: number;
  reserve: DepthCandidate;
};

// Ficha compacta do reserva embaixo do titular no campo: ordem, nome,
// marca de improvisado e o overall dele NA posição da vaga.
export const LineupReserveChip = ({
  rank,
  reserve,
}: LineupReserveChipProps) => (
  <span
    className={
      'flex h-5.5 w-full items-center gap-1 rounded-md bg-background/80 pr-0.5 pl-1.5 text-[11px]'
    }
  >
    <span
      className={'font-mono font-semibold text-[10px] text-muted-foreground'}
    >
      {`${rank}º`}
    </span>
    <span className={'min-w-0 flex-1 truncate text-left font-medium'}>
      {reserve.player.name}
    </span>
    {!reserve.isNatural && (
      <span
        title={'Improvisado: posição fora das cadastradas'}
        className={'font-mono font-semibold text-[9px] text-warning'}
      >
        {'IMP'}
      </span>
    )}
    <span
      className={cn(
        'grid h-4 min-w-5.5 place-items-center rounded px-0.5 font-display font-extrabold text-[12px] text-accent-foreground leading-none',
        getOverallRatingIndicatorClassName(reserve.overall),
      )}
    >
      {reserve.overall}
    </span>
  </span>
);
