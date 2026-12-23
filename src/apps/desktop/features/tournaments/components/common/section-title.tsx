import type { ReactNode } from 'react';
import { cn } from '@/lib';

type SectionTitleProps = {
  id: string;
  title: string;
  // Texto curto em mono ao lado do título (ex.: "12 de 16").
  meta?: string;
  metaTone?: 'muted' | 'success' | 'pill';
  // Controle no fim da linha (ex.: switch das cotas).
  children?: ReactNode;
  className?: string;
};

export const SectionTitle = ({
  id,
  title,
  meta,
  metaTone = 'muted',
  children,
  className,
}: SectionTitleProps) => (
  <div className={cn('flex items-center gap-2.5', className)}>
    <h2
      id={id}
      className={
        'font-display font-extrabold text-[22px] uppercase leading-[0.95] tracking-[0.02em]'
      }
    >
      {title}
    </h2>
    {meta && (
      <span
        className={cn(
          'font-mono text-xs',
          metaTone === 'muted' && 'text-muted-foreground',
          metaTone === 'success' && 'text-success',
          metaTone === 'pill' &&
            'rounded-full border border-border-strong px-2 py-0.5 text-[11px] text-muted-foreground',
        )}
      >
        {meta}
      </span>
    )}
    <span aria-hidden={'true'} className={'h-px flex-1 bg-border'} />
    {children}
  </div>
);
