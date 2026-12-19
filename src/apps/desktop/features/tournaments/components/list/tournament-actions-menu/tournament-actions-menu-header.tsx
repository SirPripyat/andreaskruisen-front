import type { Tournament } from '@/features/season/tournaments';
import {
  getTournamentStatus,
  TOURNAMENT_FORMAT_SHORT_LABELS,
} from '@/features/season/tournaments';
import { formatShortDate } from '@/lib';
import { TournamentStatusPill } from '@/shared/features/tournaments';

type TournamentActionsMenuHeaderProps = {
  tournament: Tournament;
};

const getContextLine = (tournament: Tournament) => {
  const where =
    tournament.currentPhase?.name ??
    TOURNAMENT_FORMAT_SHORT_LABELS[tournament.format];
  const when = tournament.finishedAt
    ? `encerrado em ${formatShortDate(tournament.finishedAt)}`
    : `criado em ${formatShortDate(tournament.createdAt)}`;

  return `${where} · ${when}`;
};

// Contexto do torneio no topo do menu: confirma em qual card a ação vai cair.
export const TournamentActionsMenuHeader = ({
  tournament,
}: TournamentActionsMenuHeaderProps) => (
  <div className={'flex flex-col gap-1.5 px-2.5 pt-2.5 pb-3'}>
    <div className={'flex items-center justify-between gap-2'}>
      <span className={'truncate font-semibold text-[13px]'}>
        {tournament.name}
      </span>
      <TournamentStatusPill status={getTournamentStatus(tournament)} />
    </div>
    <span className={'text-muted-foreground text-xs'}>
      {getContextLine(tournament)}
    </span>
  </div>
);
