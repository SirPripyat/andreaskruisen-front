import { TrophyIcon } from 'lucide-react';
import type { MatchPenalties } from '@/features/season/tournaments';
import { cn } from '@/lib';

type PenaltiesResultProps = {
  penalties: MatchPenalties;
  homeTeamId: string;
  awayTeamId: string;
};

// Pênaltis já decididos, na partida travada.
export const PenaltiesResult = ({
  penalties,
  homeTeamId,
  awayTeamId,
}: PenaltiesResultProps) => (
  <div
    className={
      'flex items-center justify-center gap-3 border-t px-6 py-3.5 font-mono text-sm'
    }
  >
    <span
      className={
        'font-semibold text-[11px] text-muted-foreground uppercase tracking-[0.12em]'
      }
    >
      {'Pênaltis'}
    </span>
    <span
      className={cn(
        'font-semibold tabular-nums',
        penalties.winnerTeamId === homeTeamId && 'text-success',
      )}
    >
      {penalties.homeScore}
    </span>
    <span className={'text-muted-foreground'}>{'×'}</span>
    <span
      className={cn(
        'font-semibold tabular-nums',
        penalties.winnerTeamId === awayTeamId && 'text-success',
      )}
    >
      {penalties.awayScore}
    </span>
    <TrophyIcon aria-hidden={'true'} className={'size-3.5 text-success'} />
  </div>
);
