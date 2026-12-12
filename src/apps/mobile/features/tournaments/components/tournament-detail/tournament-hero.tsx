import { TrophyIcon } from 'lucide-react';
import { TeamCrest } from '@/apps/mobile/components';
import {
  type Tournament,
  TournamentFormatIcon,
  useLeagueProgress,
  useTournament,
  useTournamentPhaseStepper,
} from '@/features/season/tournaments';
import { cn, formatDate } from '@/lib';
import {
  getTournamentStatus,
  TOURNAMENT_FORMAT_SHORT_LABELS,
  TOURNAMENT_STATUS_TILE_CLASSES,
} from '../../utils';
import { PhaseSteps } from './phase-steps';

type TournamentHeroProps = {
  tournament: Tournament;
};

export const TournamentHero = ({ tournament }: TournamentHeroProps) => {
  const status = getTournamentStatus(tournament);
  const steps = useTournamentPhaseStepper(tournament.id);
  const leagueProgress = useLeagueProgress(tournament.id);
  const { data: dashboard } = useTournament(tournament.id);

  const { champion, currentPhase } = tournament;

  const progressLabel = leagueProgress
    ? `Rodada ${leagueProgress.currentRound} de ${leagueProgress.totalRounds}`
    : dashboard && `${dashboard.playedMatches}/${dashboard.totalMatches} jogos`;

  const leaguePercent = leagueProgress
    ? Math.round(
        (leagueProgress.playedMatches / leagueProgress.totalMatches) * 100,
      )
    : 0;

  return (
    <article className={'overflow-hidden rounded-2xl border bg-card'}>
      <div className={'flex items-center gap-3 p-3.5'}>
        <div
          className={cn(
            'grid size-11 shrink-0 place-items-center rounded-xl',
            TOURNAMENT_STATUS_TILE_CLASSES[status],
          )}
        >
          <TournamentFormatIcon
            format={tournament.format}
            className={'size-5.5'}
          />
        </div>

        <div className={'flex min-w-0 flex-1 flex-col gap-0.5'}>
          <h1
            className={
              'truncate font-display font-extrabold text-2xl uppercase leading-none tracking-wide'
            }
          >
            {tournament.name}
          </h1>
          <span className={'truncate font-mono text-muted-foreground text-xs'}>
            {TOURNAMENT_FORMAT_SHORT_LABELS[tournament.format]} ·{' '}
            {tournament.maxTeams} times · {formatDate(tournament.createdAt)}
          </span>
        </div>
      </div>

      {status === 'live' && currentPhase && (
        <div
          className={
            'flex items-center justify-between gap-2 border-t bg-background/60 px-3.5 py-2.5'
          }
        >
          <span
            className={
              'inline-flex h-6.5 min-w-0 items-center gap-1.5 rounded-full bg-accent-surface px-2.5 font-semibold text-accent text-xs'
            }
          >
            <span
              className={
                'size-1.5 shrink-0 animate-pulse rounded-full bg-accent ring-3 ring-accent/20'
              }
            />
            <span className={'truncate'}>{currentPhase.name}</span>
          </span>
          {progressLabel && (
            <span
              className={
                'shrink-0 font-mono text-muted-foreground text-xs tabular-nums'
              }
            >
              {progressLabel}
            </span>
          )}
        </div>
      )}

      {status === 'pending' && (
        <div
          className={
            'flex items-center gap-2 border-t bg-background/60 px-3.5 py-2.5'
          }
        >
          <span
            className={
              'inline-flex h-6.5 items-center rounded-full border border-border-strong border-dashed px-2.5 font-semibold text-muted-foreground text-xs'
            }
          >
            {'Não iniciado'}
          </span>
        </div>
      )}

      {status === 'done' && champion && (
        <div
          className={
            'flex items-center gap-2.5 border-t bg-warning-surface/60 px-3.5 py-2.5'
          }
        >
          <TeamCrest crestUrl={champion.crestUrl} className={'size-8'} />
          <div className={'flex min-w-0 flex-1 flex-col'}>
            <span
              className={
                'font-mono font-semibold text-[10px] text-value uppercase tracking-wider'
              }
            >
              {'Campeão'}
            </span>
            <span className={'truncate font-semibold text-sm'}>
              {champion.name}
              {champion.owner && (
                <span className={'font-normal text-muted-foreground'}>
                  {' '}
                  · {champion.owner.name}
                </span>
              )}
            </span>
          </div>
          <TrophyIcon className={'size-5 shrink-0 text-value'} />
        </div>
      )}

      {steps.length > 0 && (
        <div className={'border-t px-1.5 pt-3.5 pb-3'}>
          <PhaseSteps steps={steps} />
        </div>
      )}

      {leagueProgress && (
        <div className={'flex flex-col gap-1.5 border-t px-3.5 py-3'}>
          <div className={'flex items-baseline justify-between gap-2'}>
            <span
              className={
                'font-mono font-semibold text-[10px] text-muted-foreground uppercase tracking-wider'
              }
            >
              {'Progresso da temporada'}
            </span>
            <span className={'font-mono font-semibold text-xs tabular-nums'}>
              {leagueProgress.playedMatches}/{leagueProgress.totalMatches}{' '}
              {'jogos'}
            </span>
          </div>
          <div className={'h-1.5 overflow-hidden rounded-full bg-muted'}>
            <div
              className={cn(
                'h-full rounded-full',
                status === 'done' ? 'bg-value' : 'bg-accent',
              )}
              style={{ width: `${leaguePercent}%` }}
            />
          </div>
        </div>
      )}
    </article>
  );
};
