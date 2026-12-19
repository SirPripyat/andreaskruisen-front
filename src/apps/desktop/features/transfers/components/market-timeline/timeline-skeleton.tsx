import { Skeleton } from '@/components/ui';

const SKELETON_COUNT = 3;

export const TimelineSkeleton = () => (
  <div className={'flex flex-col gap-3'}>
    {Array.from({ length: SKELETON_COUNT }, (_, index) => (
      <Skeleton
        // biome-ignore lint/suspicious/noArrayIndexKey: fixed-size placeholder list, order never changes
        key={index}
        className={'h-24 w-full rounded-2xl'}
      />
    ))}
  </div>
);
