import { Card, Skeleton } from '@/components/ui';

export const DashboardNextMatchesCardSkeleton = () => (
  <Card size={'lg'} className={'gap-2 md:gap-3'}>
    <Skeleton className={'h-5 w-24'} />
    <Skeleton className={'h-12 w-full'} />
    <Skeleton className={'h-12 w-full'} />
  </Card>
);
