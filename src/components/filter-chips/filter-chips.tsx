import type { ReactNode } from 'react';
import { cn } from '@/lib';
import { Chip } from './chip';

export type FilterChipsSize = 'sm' | 'md' | 'lg';

export type FilterChipOption<Value extends string> = {
  value: Value;
  label: ReactNode;
  count?: number;
};

type FilterChipsProps<Value extends string> = {
  value: Value;
  onChange: (value: Value) => void;
  options: FilterChipOption<Value>[];
  size?: FilterChipsSize;
  wrap?: boolean;
  ariaLabel?: string;
  className?: string;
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
  return (
    <div
      role={'toolbar'}
      aria-label={ariaLabel}
      className={cn(
        'flex gap-2',
        size === 'sm' && 'gap-1',
        wrap
          ? 'flex-wrap'
          : 'overflow-x-auto pb-0.5 scrollbar-none [&::-webkit-scrollbar]:hidden',
        className,
      )}
    >
      {options.map((option) => (
        <Chip
          key={option.value}
          option={option}
          value={value}
          size={size}
          onChange={onChange}
        />
      ))}
    </div>
  );
};
