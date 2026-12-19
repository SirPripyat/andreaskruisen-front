import { ChevronRightIcon } from 'lucide-react';
import { useNavigate } from 'react-router';
import { Button, Card } from '@/components/ui';
import type { DashboardSquad } from '../../types';
import { SQUAD_CARD_VARIANTS, type SquadCardVariant } from '../../utils';
import { DashboardSquadCardSkeleton } from './dashboard-squad-card-skeleton';
import { SquadTopPlayer } from './squad-top-player';
import { StartersAverage } from './starters-average';

type DashboardSquadCardProps = {
  teamId?: string;
  squad?: DashboardSquad;
  isPending: boolean;
  variant?: SquadCardVariant;
};

export const DashboardSquadCard = ({
  teamId,
  isPending,
  squad,
  variant = 'bars',
}: DashboardSquadCardProps) => {
  const navigate = useNavigate();

  if (isPending) return <DashboardSquadCardSkeleton />;
  if (!squad) return null;

  const { Sectors, getSubtitle, showStartersAverage } =
    SQUAD_CARD_VARIANTS[variant];

  const sectors = Object.entries(squad.averages).map(([sector, average]) => ({
    sector,
    average,
  }));

  return (
    <Card size={'lg'}>
      <div className={'flex items-center justify-between gap-2'}>
        <h2 className={'font-semibold text-sm'}>{'Elenco'}</h2>
        <span className={'font-mono text-[11px] text-muted-foreground'}>
          {getSubtitle(squad)}
        </span>
      </div>

      {showStartersAverage && (
        <StartersAverage value={squad.startersAverageOverall} />
      )}

      <Sectors sectors={sectors} />

      {squad.topPlayer && <SquadTopPlayer player={squad.topPlayer} />}

      <Button
        variant={'link'}
        className={'mt-auto'}
        onClick={() => navigate(`/teams/${teamId}?tab=roster`)}
      >
        {'Gerenciar elenco'}
        <ChevronRightIcon className={'ml-auto size-3.5'} />
      </Button>
    </Card>
  );
};
