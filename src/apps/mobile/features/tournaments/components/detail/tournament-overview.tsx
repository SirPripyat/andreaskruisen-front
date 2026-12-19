import { ChevronRightIcon } from 'lucide-react';
import { TeamCrest } from '@/components';
import { Button } from '@/components/ui';
import { type Tournament, useTournament } from '@/features/season/tournaments';
import { cn } from '@/lib';
import { useTournamentDetailDashboard } from '../../hooks';

export const LABEL_CLASSES =
  'font-mono font-semibold text-[10px] text-muted-foreground uppercase tracking-wider';

type TournamentOverviewProps = {
  tournament: Tournament;
  onRegisterGoals: (matchId: string) => void;
};

export const TournamentOverview = ({
  tournament,
  onRegisterGoals,
}: TournamentOverviewProps) => {
  const { data: dashboard } = useTournament(tournament.id);
  const { nextMatch: nextMatchSummary } = useTournamentDetailDashboard(
    tournament.id,
  );

  const nextMatch = tournament.finishedAt ? null : dashboard?.nextMatch;

  if (!nextMatch?.awayTeam) return null;

  return (
    <article className={'overflow-hidden rounded-2xl border'}>
      <span className={cn(LABEL_CLASSES, 'block truncate px-3.5 pt-2.5')}>
        {'Próxima partida · '}
        {nextMatchSummary.sub}
      </span>

      <div
        className={
          'grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2.5 px-3.5 pt-2.5 pb-3.5'
        }
      >
        <div className={'flex min-w-0 items-center gap-2'}>
          <TeamCrest crestUrl={nextMatch.homeTeam.crestUrl} />
          <span className={'truncate font-semibold text-sm'}>
            {nextMatch.homeTeam.name}
          </span>
        </div>
        <span className={'font-mono text-muted-foreground text-xs'}>{'×'}</span>
        <div className={'flex min-w-0 items-center justify-end gap-2'}>
          <span className={'truncate font-semibold text-sm'}>
            {nextMatch.awayTeam.name}
          </span>
          <TeamCrest crestUrl={nextMatch.awayTeam.crestUrl} />
        </div>
      </div>

      <Button
        variant={'unstyled'}
        type={'button'}
        onClick={() => onRegisterGoals(nextMatch.id)}
        className={
          'flex w-full items-center justify-between gap-2 border-t bg-background/60 px-3.5 py-2.5 active:bg-muted'
        }
      >
        <span
          className={
            'inline-flex h-6.5 items-center rounded-full border border-border-strong border-dashed px-2.5 font-semibold text-muted-foreground text-xs'
          }
        >
          {'A jogar'}
        </span>
        <span
          className={
            'inline-flex items-center gap-0.5 font-semibold text-accent text-sm'
          }
        >
          {'Registrar gols'}
          <ChevronRightIcon className={'size-4'} />
        </span>
      </Button>
    </article>
  );
};
