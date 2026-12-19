import { Skeleton } from '@/components/ui';

export const FixturesSkeleton = () => (
  <div className={'flex flex-col gap-3.5'}>
    <Skeleton className={'h-9 w-96 rounded-full'} />
    <Skeleton className={'h-64 w-full rounded-2xl'} />
  </div>
);
