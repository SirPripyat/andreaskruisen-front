import type { ReactNode } from 'react';
import { cn } from '@/lib';

type SectionTitleProps = {
  title: ReactNode;
  count?: ReactNode;
  muted?: boolean;
  trailing?: ReactNode;
};

// Título de seção das listas mobile (Torneios, Mercado): display + contagem + fio.
export const SectionTitle = ({
  title,
  count,
  muted,
  trailing,
}: SectionTitleProps) => (
  <div className={'flex items-center gap-2'}>
    <h2
      className={cn(
        'truncate font-display font-extrabold text-xl uppercase tracking-wide',
        muted && 'text-muted-foreground',
      )}
    >
      {title}
    </h2>
    {count !== undefined && (
      <span className={'shrink-0 font-mono text-muted-foreground text-xs'}>
        {count}
      </span>
    )}
    <span className={'h-px min-w-4 flex-1 bg-border'} />
    {trailing}
  </div>
);
