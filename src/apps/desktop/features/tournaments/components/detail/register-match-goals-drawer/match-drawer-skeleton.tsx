import { Skeleton } from '@/components/ui';

const GOAL_SKELETONS = [
  { side: 'home', count: 2 },
  { side: 'away', count: 1 },
];
const STANDING_SKELETON_KEYS = ['s1', 's2', 's3', 's4'];

export const MatchDrawerSkeleton = () => (
  <div
    className={
      'grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)_20rem] items-start gap-10 px-10 py-7'
    }
  >
    <span role={'status'} className={'sr-only'}>
      {'Carregando partida…'}
    </span>
    <div aria-hidden={'true'} className={'flex min-w-0 flex-col gap-6'}>
      <div
        className={
          'flex items-center justify-between gap-5 rounded-[18px] border bg-background/50 px-6 py-5.5'
        }
      >
        <div className={'flex items-center gap-3.5'}>
          <Skeleton className={'size-14 rounded-full'} />
          <Skeleton className={'h-6 w-32'} />
        </div>
        <div className={'flex items-center gap-3.5'}>
          <Skeleton className={'h-19 w-13 rounded-xl'} />
          <Skeleton className={'h-19 w-13 rounded-xl'} />
        </div>
        <div className={'flex items-center gap-3.5'}>
          <Skeleton className={'h-6 w-32'} />
          <Skeleton className={'size-14 rounded-full'} />
        </div>
      </div>
      <div className={'grid grid-cols-2 gap-4'}>
        {GOAL_SKELETONS.map(({ side, count }) => (
          <div key={side} className={'flex flex-col gap-2.5'}>
            <div className={'flex h-8 items-center gap-2.5'}>
              <Skeleton className={'size-6 rounded-full'} />
              <Skeleton className={'h-3.5 w-22'} />
            </div>
            {Array.from(
              { length: count },
              (_, index) => `${side}-${index}`,
            ).map((key) => (
              <Skeleton key={key} className={'h-26 rounded-xl'} />
            ))}
          </div>
        ))}
      </div>
    </div>
    <div aria-hidden={'true'} className={'flex flex-col gap-3.5'}>
      <Skeleton className={'h-3.25 w-38'} />
      <div className={'overflow-hidden rounded-[18px] border bg-background/50'}>
        <div className={'flex items-center justify-between px-3 pt-3.5 pb-3'}>
          <Skeleton className={'h-5 w-20'} />
          <Skeleton className={'h-3 w-18'} />
        </div>
        {STANDING_SKELETON_KEYS.map((key) => (
          <div
            key={key}
            className={'flex h-10.5 items-center gap-2 border-t px-3'}
          >
            <Skeleton className={'size-5 rounded-full'} />
            <Skeleton className={'h-3 flex-1'} />
            <Skeleton className={'h-3 w-14'} />
          </div>
        ))}
      </div>
    </div>
  </div>
);
