import {
  ChevronRightIcon,
  EllipsisVerticalIcon,
  TrophyIcon,
} from 'lucide-react';
import { Link } from 'react-router';
import {
  type Tournament,
  TournamentFormatIcon,
} from '@/features/season/tournaments';
import { cn, formatDate } from '@/lib';
import {
  getTournamentStatus,
  TOURNAMENT_FORMAT_SHORT_LABELS,
  TOURNAMENT_STATUS_TILE_CLASSES,
} from '../utils';

type TournamentCardProps = {
  tournament: Tournament;
  onOpenActions: (tournament: Tournament) => void;
};

export const TournamentCard = ({
  tournament,
  onOpenActions,
}: TournamentCardProps) => {
  const status = getTournamentStatus(tournament);
  const { champion, currentPhase } = tournament;

  return (
    <article
      className={
        'relative overflow-hidden rounded-2xl border bg-card transition-colors active:bg-accent/5'
      }
    >
      <div className={'flex items-center gap-3 py-3.5 pr-1 pl-3.5'}>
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

        <Link
          to={`/tournaments/${tournament.id}`}
          className={
            'flex min-w-0 flex-1 flex-col gap-0.5 after:absolute after:inset-0'
          }
        >
          <span className={'truncate font-semibold text-base leading-tight'}>
            {tournament.name}
          </span>
          <span className={'truncate font-mono text-muted-foreground text-xs'}>
            {TOURNAMENT_FORMAT_SHORT_LABELS[tournament.format]} ·{' '}
            {tournament.maxTeams} times · {formatDate(tournament.createdAt)}
          </span>
        </Link>

        <button
          type={'button'}
          aria-label={`Ações para ${tournament.name}`}
          onClick={() => onOpenActions(tournament)}
          className={
            'relative z-10 grid size-11 shrink-0 place-items-center rounded-full text-muted-foreground active:bg-muted'
          }
        >
          <EllipsisVerticalIcon className={'size-5'} />
        </button>
      </div>

      {status === 'live' && currentPhase && (
        <div
          className={
            'flex items-center justify-between gap-2 border-t bg-background/60 px-3.5 py-2.5'
          }
        >
          <span
            className={
              'inline-flex h-6.5 items-center gap-1.5 rounded-full bg-accent-surface px-2.5 font-semibold text-accent text-xs'
            }
          >
            <span
              className={
                'size-1.5 animate-pulse rounded-full bg-accent ring-3 ring-accent/20'
              }
            />
            {currentPhase.name}
          </span>
          <span
            className={
              'inline-flex items-center gap-0.5 font-semibold text-accent text-sm'
            }
          >
            {'Ver tabela'}
            <ChevronRightIcon className={'size-4'} />
          </span>
        </div>
      )}

      {status === 'pending' && (
        <div
          className={
            'flex items-center justify-between gap-2 border-t bg-background/60 px-3.5 py-2.5'
          }
        >
          <span
            className={
              'inline-flex h-6.5 items-center rounded-full border border-border-strong border-dashed px-2.5 font-semibold text-muted-foreground text-xs'
            }
          >
            {'Não iniciado'}
          </span>
          <ChevronRightIcon className={'size-4 text-muted-foreground'} />
        </div>
      )}

      {status === 'done' && champion && (
        <div
          className={
            'flex items-center gap-2.5 border-t bg-warning-surface/60 px-3.5 py-2.5'
          }
        >
          <img
            src={champion.crestUrl}
            alt={''}
            className={'size-8 shrink-0 object-contain'}
            onError={(event) => {
              event.currentTarget.style.visibility = 'hidden';
            }}
          />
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
    </article>
  );
};
