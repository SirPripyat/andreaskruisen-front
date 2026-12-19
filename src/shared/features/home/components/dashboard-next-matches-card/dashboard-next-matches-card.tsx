import { Card } from '@/components/ui';
import type { DashboardUpcomingMatch } from '../../types';
import { DashboardNextMatchesCardSkeleton } from './dashboard-next-matches-card-skeleton';
import { UpcomingMatchesList } from './upcoming-matches-list';

type DashboardNextMatchesCardProps = {
  matches?: DashboardUpcomingMatch[];
  isPending: boolean;
};

export const DashboardNextMatchesCard = ({
  matches,
  isPending,
}: DashboardNextMatchesCardProps) => {
  if (isPending || !matches) return <DashboardNextMatchesCardSkeleton />;

  return (
    <Card size={'lg'} className={'gap-2 md:gap-3'}>
      <h2 className={'font-semibold text-sm'}>{'Agenda'}</h2>
      <UpcomingMatchesList matches={matches} />
    </Card>
  );
};
