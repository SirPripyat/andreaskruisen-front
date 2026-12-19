import { Card, Skeleton } from '@/components/ui';

export const DashboardSquadCardSkeleton = () => (
  <Card size={'lg'}>
    <Skeleton className={'h-5 w-24'} />
    <Skeleton className={'h-16 w-full'} />
    <Skeleton className={'h-20 w-full'} />
  </Card>
);
