import type { ReactNode } from 'react';
import { cn } from '@/lib';

type FilterChipsSize = 'sm' | 'md' | 'lg';

type FilterChipOption<Value extends string> = {
  value: Value;
  label: ReactNode;
  count?: number;
};

type FilterChipsProps<Value extends string> = {
  value: Value;
  onChange: (value: Value) => void;
  options: FilterChipOption<Value>[];
  // sm: posições/setores (mono, compacto); md: filtros de lista; lg: filtro
  // principal de tela mobile (alvo de toque de 40px).
  size?: FilterChipsSize;
  // Quebra linha em vez de rolar na horizontal.
  wrap?: boolean;
  ariaLabel?: string;
  className?: string;
};

const SIZE_CLASSES: Record<
  FilterChipsSize,
  { chip: string; inactive: string; count: string; activeCount: string }
> = {
  sm: {
    chip: 'gap-1 px-2.5 py-1 font-mono font-semibold text-[11px]',
    inactive: 'text-muted-foreground hover:bg-muted/40',
    count: 'opacity-70',
    activeCount: 'opacity-80',
  },
  md: {
    chip: 'gap-1.5 px-3.5 py-1.5 font-medium text-xs',
    inactive: 'text-muted-foreground hover:bg-muted/40',
    count: 'font-mono text-[10.5px] opacity-70',
    activeCount: 'opacity-80',
  },
  lg: {
    chip: 'h-10 gap-2 px-3.5 font-semibold text-sm active:scale-95',
    inactive: 'border-border bg-card text-foreground',
    count:
      'inline-grid h-4.5 min-w-4.5 place-items-center rounded-full bg-muted px-1.5 font-mono text-[11px] text-muted-foreground tabular-nums',
    activeCount: 'bg-background/20 text-background',
  },
};

export const FilterChips = <Value extends string>({
  value,
  onChange,
  options,
  size = 'md',
  wrap = false,
  ariaLabel,
  className,
}: FilterChipsProps<Value>) => {
  const sizeClasses = SIZE_CLASSES[size];

  return (
    <div
      role={'toolbar'}
      aria-label={ariaLabel}
      className={cn(
        'flex gap-2',
        size === 'sm' && 'gap-1',
        wrap
          ? 'flex-wrap'
          : 'overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
        className,
      )}
    >
      {options.map((option) => {
        const isActive = option.value === value;

        return (
          <button
            key={option.value}
            type={'button'}
            aria-pressed={isActive}
            onClick={() => onChange(option.value)}
            className={cn(
              'inline-flex shrink-0 items-center rounded-full border transition-colors',
              sizeClasses.chip,
              isActive
                ? 'border-foreground bg-foreground text-background'
                : sizeClasses.inactive,
            )}
          >
            {option.label}
            {option.count !== undefined && (
              <span
                className={cn(
                  sizeClasses.count,
                  isActive && sizeClasses.activeCount,
                )}
              >
                {option.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};
