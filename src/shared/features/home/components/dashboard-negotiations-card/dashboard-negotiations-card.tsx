import { ChevronRightIcon } from 'lucide-react';
import { Link } from 'react-router';
import { StatusBadge } from '@/components';
import { Button, Card } from '@/components/ui';
import type { DashboardNegotiations } from '../../types';
import { DashboardNegotiationsCardSkeleton } from './dashboard-negotiations-card-skeleton';
import { PendingNegotiationsList } from './pending-negotiations-list';

type DashboardNegotiationsCardProps = {
  negotiations?: DashboardNegotiations;
  isPending: boolean;
};

export const DashboardNegotiationsCard = ({
  negotiations,
  isPending,
}: DashboardNegotiationsCardProps) => {
  if (isPending || !negotiations) return <DashboardNegotiationsCardSkeleton />;

  const { pendingCount, latestPending } = negotiations;

  return (
    <Card size={'lg'} className={'md:gap-4'}>
      <div className={'flex items-center justify-between gap-2'}>
        <h2 className={'font-semibold text-sm'}>{'Negociações'}</h2>

        {pendingCount > 0 && (
          <StatusBadge tone={'warning'}>
            {`${pendingCount} aguardando você`}
          </StatusBadge>
        )}
      </div>

      <PendingNegotiationsList negotiations={latestPending} />

      <Button
        variant={'link'}
        className={'mt-auto'}
        nativeButton={false}
        render={<Link to={'/market?tab=negotiations'} />}
      >
        {'Todas as negociações'}
        <ChevronRightIcon className={'ml-auto size-3.5'} />
      </Button>
    </Card>
  );
};
