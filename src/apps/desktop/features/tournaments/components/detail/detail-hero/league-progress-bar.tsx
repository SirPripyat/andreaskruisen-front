import { formatRoundLabel } from '@/features/season/tournaments';
import { cn } from '@/lib';
import { useLeagueProgress } from '@/shared/features/tournaments';
import { KICKER_CLASS } from '../../../constants';

type LeagueProgressBarProps = {
  tournamentId: string;
};

export const LeagueProgressBar = ({ tournamentId }: LeagueProgressBarProps) => {
  const progress = useLeagueProgress(tournamentId);

  if (!progress) return null;

  const percent = Math.round(
    (progress.playedMatches / progress.totalMatches) * 100,
  );

  return (
    <div className={'flex flex-col gap-2'}>
      <div className={'flex items-baseline justify-between gap-2'}>
        <span className={cn(KICKER_CLASS, 'text-muted-foreground')}>
          Progresso da temporada
        </span>
        <span className={'font-mono font-semibold text-xs tabular-nums'}>
          {`${formatRoundLabel(progress)} · ${progress.playedMatches}/${progress.totalMatches} jogos`}
        </span>
      </div>
      <div className={'h-2 overflow-hidden rounded-full bg-muted'}>
        <div
          className={'h-full rounded-full bg-accent'}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
};
