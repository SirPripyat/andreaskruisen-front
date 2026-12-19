import { PageHeader } from '@/components';
import {
  getTournamentStatus,
  TOURNAMENT_FORMAT_SHORT_LABELS,
  type Tournament,
} from '@/features/season/tournaments';
import { cn, formatDate } from '@/lib';
import { TournamentStatusChip } from '@/shared/features/tournaments';
import { KICKER_CLASS } from '../../constants';

type DetailPageHeaderProps = {
  tournament: Tournament;
};

export const DetailPageHeader = ({ tournament }: DetailPageHeaderProps) => {
  const kicker = [
    TOURNAMENT_FORMAT_SHORT_LABELS[tournament.format],
    `${tournament.maxTeams} times`,
    tournament.finishedAt
      ? `encerrado em ${formatDate(tournament.finishedAt)}`
      : `criado em ${formatDate(tournament.createdAt)}`,
  ]
    .filter(Boolean)
    .join(' · ');

  return (
    <PageHeader
      description={
        <div className={'flex flex-wrap items-center gap-2.5'}>
          <TournamentStatusChip status={getTournamentStatus(tournament)} />
          <span className={cn(KICKER_CLASS, 'text-muted-foreground')}>
            {kicker}
          </span>
        </div>
      }
      title={tournament.name}
    />
  );
};
