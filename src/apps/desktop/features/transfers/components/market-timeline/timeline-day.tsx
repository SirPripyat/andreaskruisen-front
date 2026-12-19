import { SectionHeading } from '@/components';
import type { groupTransfersByDay } from '@/features/season/transfers';
import { formatNumber } from '@/lib';
import { MarketTransferRow } from '../market-transfer-row';

type TimelineDayProps = {
  day: ReturnType<typeof groupTransfersByDay>[number];
};

export const TimelineDay = ({ day }: TimelineDayProps) => (
  <section className={'flex flex-col gap-3'}>
    <SectionHeading
      title={
        day.title === day.dateLabel
          ? day.title
          : `${day.title} · ${day.dateLabel}`
      }
      count={formatNumber(day.transfers.length)}
    />
    {day.transfers.map((transfer) => (
      <MarketTransferRow key={transfer.transferId} transfer={transfer} />
    ))}
  </section>
);
