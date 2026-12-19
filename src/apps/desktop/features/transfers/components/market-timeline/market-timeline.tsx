import type { ReactNode } from 'react';
import { groupTransfersByDay, useTransfers } from '@/features/season/transfers';
import { getErrorMessage } from '@/lib';
import { TimelineDay } from './timeline-day';
import { TimelineSkeleton } from './timeline-skeleton';

type MarketTimelineProps = {
  emptyState: ReactNode;
};

export const MarketTimeline = ({ emptyState }: MarketTimelineProps) => {
  const { data: transfers, isPending, isError, error } = useTransfers();

  if (isPending) return <TimelineSkeleton />;

  if (isError) {
    return (
      <p className={'text-destructive text-sm'}>
        {getErrorMessage(error, 'Não foi possível carregar as transferências.')}
      </p>
    );
  }

  const days = groupTransfersByDay(transfers);

  if (days.length === 0) return emptyState;

  return (
    <div className={'flex flex-col gap-6'}>
      {days.map((day) => (
        <TimelineDay key={day.key} day={day} />
      ))}
    </div>
  );
};
