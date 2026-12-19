import { Skeleton } from '@/components/ui';
import { TICKET_GRID_CLASS } from './negotiations-constants';

const SKELETON_COUNT = 2;

export const NegotiationsSkeleton = () => (
  <div className={TICKET_GRID_CLASS}>
    {Array.from({ length: SKELETON_COUNT }, (_, index) => (
      <Skeleton
        // biome-ignore lint/suspicious/noArrayIndexKey: fixed-size placeholder list, order never changes
        key={index}
        className={'h-60 w-full rounded-2xl'}
      />
    ))}
  </div>
);
