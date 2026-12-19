import { Link } from 'react-router';
import { Button, Card } from '@/components/ui';
import type { DashboardMarket } from '../../types';
import { toPlayerMovements } from '../../utils';
import { DashboardMarketCardSkeleton } from './dashboard-market-card-skeleton';
import { PlayerMovementsList } from './player-movements-list';

type DashboardMarketCardProps = {
  transfers?: DashboardMarket;
  isPending: boolean;
};

export const DashboardMarketCard = ({
  transfers,
  isPending,
}: DashboardMarketCardProps) => {
  if (isPending || !transfers) return <DashboardMarketCardSkeleton />;

  return (
    <Card size={'lg'} className={'gap-2 md:gap-3'}>
      <div className={'flex items-center justify-between gap-2'}>
        <h2 className={'font-semibold text-sm'}>{'Mercado'}</h2>
        <Button
          variant={'link'}
          nativeButton={false}
          render={<Link to={'/market'} />}
        >
          {'Ver tudo'}
        </Button>
      </div>

      <PlayerMovementsList
        movements={toPlayerMovements(transfers.latestTransfers)}
      />
    </Card>
  );
};
