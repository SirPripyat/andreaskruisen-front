import type { ReactNode } from 'react';
import { cn } from '@/lib';

type FilterFieldProps = {
  label: string;
  // Valor resumido à direita do rótulo (ex.: faixa escolhida num slider).
  value?: ReactNode;
  className?: string;
  children: ReactNode;
};

export const FilterField = ({
  label,
  value,
  className,
  children,
}: FilterFieldProps) => (
  <div className={cn('flex flex-col gap-2', className)}>
    <div className={'flex items-baseline justify-between gap-2'}>
      <span
        className={
          'font-mono font-semibold text-[11px] text-muted-foreground uppercase tracking-[0.08em]'
        }
      >
        {label}
      </span>
      {value}
    </div>
    {children}
  </div>
);
