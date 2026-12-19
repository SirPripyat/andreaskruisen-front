import { Skeleton } from '@/components/ui';

export const KnockoutSkeleton = () => (
  <div className={'flex flex-col gap-3.5'}>
    <Skeleton className={'h-7 w-48'} />
    <Skeleton className={'h-96 w-full rounded-2xl'} />
  </div>
);
