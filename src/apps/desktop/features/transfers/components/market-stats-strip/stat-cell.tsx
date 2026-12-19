import type { ReactNode } from 'react';
import { cn } from '@/lib';
import { KICKER_CLASS } from '../../constants';

type StatCellProps = {
  label: string;
  value: string;
  sub: ReactNode;
  valueClassName?: string;
};

export const StatCell = ({
  label,
  value,
  sub,
  valueClassName,
}: StatCellProps) => (
  <div className={'flex min-w-0 flex-col gap-2 bg-card px-5 py-4.5'}>
    <span className={KICKER_CLASS}>{label}</span>
    <span
      className={cn(
        'truncate font-display font-extrabold text-3xl uppercase leading-none',
        valueClassName,
      )}
    >
      {value}
    </span>
    <span className={'truncate text-[13px] text-muted-foreground'}>{sub}</span>
  </div>
);
