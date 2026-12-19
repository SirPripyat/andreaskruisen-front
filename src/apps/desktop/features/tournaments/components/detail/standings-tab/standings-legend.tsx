import { cn } from '@/lib';
import type { StandingsLegendItem } from '../../../utils';

const LEGEND_DOT: Record<StandingsLegendItem['zone'], string> = {
  direct: 'bg-info',
  qualified: 'bg-success',
  champion: 'bg-value',
};

type StandingsLegendProps = {
  items: StandingsLegendItem[];
};

export const StandingsLegend = ({ items }: StandingsLegendProps) => {
  if (items.length === 0) return null;

  return (
    <span className={'flex flex-wrap gap-x-3.5 gap-y-1'}>
      {items.map((item) => (
        <span
          key={item.label}
          className={
            'inline-flex items-center gap-1.5 text-muted-foreground text-xs'
          }
        >
          <span className={cn('h-1 w-4 rounded-sm', LEGEND_DOT[item.zone])} />
          {item.label}
        </span>
      ))}
    </span>
  );
};
