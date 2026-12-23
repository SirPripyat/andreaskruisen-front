import { cn } from '@/lib';

type PositionChipProps = {
  position: string;
  className?: string;
};

export const PositionChip = ({ position, className }: PositionChipProps) => (
  <span
    className={cn(
      'shrink-0 rounded-[5px] bg-surface-raised px-1.5 py-0.5 font-mono font-semibold text-[10px] text-muted-foreground',
      className,
    )}
  >
    {position}
  </span>
);
