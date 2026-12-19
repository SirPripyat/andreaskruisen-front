import { cn } from '@/lib';
import { KICKER_CLASS } from '../../../constants';

const VALUE_CLASS =
  'truncate font-display font-extrabold text-[28px] uppercase leading-none';

type StatTileProps = {
  label: string;
  value: string;
  sub?: string;
  percent?: number;
};

export const StatTile = ({ label, value, sub, percent }: StatTileProps) => (
  <div
    className={
      'flex min-w-0 flex-col gap-1.5 border-r px-5 py-4 last:border-r-0'
    }
  >
    <span className={cn(KICKER_CLASS, 'text-muted-foreground')}>{label}</span>
    <span className={cn(VALUE_CLASS, value === '—' && 'text-muted-foreground')}>
      {value}
    </span>
    {percent !== undefined && (
      <div className={'h-1.5 overflow-hidden rounded-full bg-muted'}>
        <div
          className={'h-full rounded-full bg-accent'}
          style={{ width: `${percent}%` }}
        />
      </div>
    )}
    {sub && (
      <span className={'truncate text-[13px] text-muted-foreground'}>
        {sub}
      </span>
    )}
  </div>
);
