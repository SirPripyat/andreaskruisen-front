import { cn, formatNumber } from '@/lib';

type OriginLegendProps = {
  label: string;
  count: number;
  dotClassName: string;
};

export const OriginLegend = ({
  label,
  count,
  dotClassName,
}: OriginLegendProps) => (
  <span className={'inline-flex items-center gap-1.5 text-muted-foreground'}>
    <span
      aria-hidden={true}
      className={cn('size-2 rounded-xs', dotClassName)}
    />
    {label}
    <span className={'font-mono text-foreground'}>{formatNumber(count)}</span>
  </span>
);
