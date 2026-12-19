import { Card, Skeleton } from '@/components/ui';

export const DashboardNegotiationsCardSkeleton = () => (
  <Card size={'lg'} className={'md:gap-4'}>
    <Skeleton className={'h-5 w-40'} />
    <Skeleton className={'h-32 w-full'} />
    <Skeleton className={'h-10 w-full'} />
  </Card>
);
