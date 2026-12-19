import { ChevronRightIcon } from 'lucide-react';
import { useNavigate } from 'react-router';
import {
  Button,
  Card,
  Skeleton,
  StatusBadge,
  type StatusBadgeTone,
} from '@/components';
import { TOURNAMENT_FORMAT_LABELS } from '@/features/season/tournaments';
import type { DashboardTournament, MyStandingStatus } from '../../types';
import { GroupStanding } from './group-standing';
import { KnockoutStanding } from './knockout-standing';
import { NoneTournamentCard } from './none-tournament-card';

type DashboardTournamentCardProps = {
  tournament?: DashboardTournament | null;
  isPending: boolean;
};

const STATUS_META: Record<
  MyStandingStatus,
  { label: string; tone: StatusBadgeTone }
> = {
  ALIVE: { label: 'Na disputa', tone: 'success' },
  ELIMINATED: { label: 'Eliminado', tone: 'critical' },
  CHAMPION: { label: 'Campeão', tone: 'warning' },
  FINISHED: { label: 'Encerrado', tone: 'muted' },
};

export const DashboardTournamentCard = ({
  tournament,
  isPending,
}: DashboardTournamentCardProps) => {
  const navigate = useNavigate();

  if (isPending) {
    return (
      <Card size={'lg'}>
        <Skeleton className={'h-5 w-40'} />
        <Skeleton className={'h-16 w-32'} />
        <Skeleton className={'h-7 w-40'} />
      </Card>
    );
  }

  if (!tournament) {
    return <NoneTournamentCard />;
  }

  const { myStanding } = tournament;

  return (
    <Card size={'lg'}>
      <div className={'flex items-center justify-between gap-2'}>
        <h2 className={'truncate font-semibold text-sm'}>{tournament.name}</h2>

        {myStanding ? (
          <StatusBadge tone={STATUS_META[myStanding.status].tone}>
            {STATUS_META[myStanding.status].label}
          </StatusBadge>
        ) : (
          <span
            className={'shrink-0 font-mono text-[11px] text-muted-foreground'}
          >
            {TOURNAMENT_FORMAT_LABELS[tournament.format]}
          </span>
        )}
      </div>

      {!myStanding && (
        <p className={'text-muted-foreground text-sm'}>
          {'Classificação ainda indisponível.'}
        </p>
      )}

      {myStanding?.type === 'KNOCKOUT' && (
        <KnockoutStanding phaseName={myStanding.phaseName} />
      )}

      {myStanding?.type === 'GROUP' && (
        <GroupStanding standing={myStanding} format={tournament.format} />
      )}

      <Button
        className={'mt-auto'}
        variant={'link'}
        onClick={() => navigate(`/tournaments/${tournament.id}`)}
      >
        Ver classificação
        <ChevronRightIcon className={'ml-auto size-3.5'} />
      </Button>
    </Card>
  );
};
