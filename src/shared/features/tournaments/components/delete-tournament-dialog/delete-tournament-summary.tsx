import type { Tournament } from '@/features/season/tournaments';
import {
  getTournamentStatus,
  TOURNAMENT_FORMAT_SHORT_LABELS,
  TOURNAMENT_STATUS_TILE_CLASSES,
} from '@/features/season/tournaments';
import { cn } from '@/lib';
import { TournamentFormatIcon } from '../tournament-format-icon';
import { TournamentStatusPill } from '../tournament-status-pill';

type DeleteTournamentSummaryProps = {
  tournament: Tournament;
  className?: string;
};

const getLosses = (tournament: Tournament) => {
  const phaseCount = tournament.phases.length;
  const losses = [`Inscrição de ${tournament.maxTeams} times`];

  if (phaseCount === 1) losses.unshift('Partidas e resultados da fase');
  if (phaseCount > 1)
    losses.unshift(`Partidas e resultados de ${phaseCount} fases`);
  if (tournament.champion)
    losses.push(`Título de campeão de ${tournament.champion.name}`);

  return losses;
};

// O torneio alvo e o que some junto com ele.
export const DeleteTournamentSummary = ({
  tournament,
  className,
}: DeleteTournamentSummaryProps) => {
  const status = getTournamentStatus(tournament);

  return (
    <div
      className={cn(
        'flex flex-col gap-3 rounded-xl border bg-surface p-3.5',
        className,
      )}
    >
      <div className={'flex items-center gap-2.5'}>
        <span
          className={cn(
            'grid size-8 shrink-0 place-items-center rounded-[9px]',
            TOURNAMENT_STATUS_TILE_CLASSES[status],
          )}
        >
          <TournamentFormatIcon
            format={tournament.format}
            className={'size-4'}
          />
        </span>
        <span className={'flex min-w-0 flex-1 flex-col'}>
          <span className={'truncate font-semibold text-sm'}>
            {tournament.name}
          </span>
          <span className={'text-muted-foreground text-xs'}>
            {`${TOURNAMENT_FORMAT_SHORT_LABELS[tournament.format]} · ${tournament.maxTeams} times`}
          </span>
        </span>
        <TournamentStatusPill status={status} />
      </div>

      <div className={'h-px bg-border'} />

      <ul className={'flex flex-col gap-2 text-[13px] leading-[18px]'}>
        {getLosses(tournament).map((loss) => (
          <li key={loss} className={'flex gap-2'}>
            <span aria-hidden={true} className={'text-destructive'}>
              {'—'}
            </span>
            {loss}
          </li>
        ))}
      </ul>
    </div>
  );
};
