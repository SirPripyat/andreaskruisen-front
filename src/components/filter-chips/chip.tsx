import { Button } from '@/components/ui';
import { cn } from '@/lib';
import type { FilterChipOption, FilterChipsSize } from './filter-chips';

type ChipProps<Value extends string> = {
  option: FilterChipOption<Value>;
  value: Value;
  onChange: (value: Value) => void;
  size: FilterChipsSize;
};

const SIZE_CLASSES: Record<
  FilterChipsSize,
  { chip: string; inactive: string; count: string; activeCount: string }
> = {
  sm: {
    chip: 'gap-1 px-2.5 py-1 font-mono font-semibold text-[11px]',
    inactive: 'text-muted-foreground hover:bg-muted/40 hover:text-foreground',
    count: 'opacity-70',
    activeCount: 'opacity-80',
  },
  md: {
    chip: 'gap-1.5 px-3.5 py-1.5 font-medium text-xs',
    inactive: 'text-muted-foreground hover:bg-muted/40 hover:text-foreground',
    count: 'font-mono text-[10.5px] opacity-70',
    activeCount: 'opacity-80',
  },
  lg: {
    chip: 'h-10 gap-2 px-3.5 font-semibold text-sm active:scale-95',
    inactive:
      'border-border bg-card text-foreground hover:border-border-strong hover:bg-muted/40',
    count:
      'inline-grid h-4.5 min-w-4.5 place-items-center rounded-full bg-muted px-1.5 font-mono text-[11px] text-muted-foreground tabular-nums',
    activeCount: 'bg-background/20 text-background',
  },
};

export const Chip = <Value extends string>({
  option,
  value,
  onChange,
  size,
}: ChipProps<Value>) => {
  const isActive = option.value === value;
  const sizeClasses = SIZE_CLASSES[size];

  return (
    <Button
      variant={'unstyled'}
      key={option.value}
      type={'button'}
      aria-pressed={isActive}
      onClick={() => onChange(option.value)}
      className={cn(
        'inline-flex shrink-0 items-center rounded-full border transition-colors cursor-pointer',
        sizeClasses.chip,
        isActive
          ? 'border-foreground bg-foreground text-background hover:bg-foreground/90'
          : sizeClasses.inactive,
      )}
    >
      {option.label}
      {option.count !== undefined && (
        <span
          className={cn(sizeClasses.count, isActive && sizeClasses.activeCount)}
        >
          {option.count}
        </span>
      )}
    </Button>
  );
};
