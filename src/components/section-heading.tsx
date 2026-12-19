import type { ReactNode } from 'react';
import { cn } from '@/lib';

type SectionHeadingProps = {
  title: ReactNode;
  // Contagem/legenda em mono ao lado do título.
  count?: ReactNode;
  // Conteúdo à direita do filete (legenda, link "ver todos"…).
  children?: ReactNode;
  muted?: boolean;
  as?: 'h2' | 'h3';
  className?: string;
};

// Título de seção do desktop: display em caixa alta + contagem em mono +
// filete até a borda.
export const SectionHeading = ({
  title,
  count,
  children,
  muted,
  as: Heading = 'h2',
  className,
}: SectionHeadingProps) => (
  <div
    className={cn('flex flex-wrap items-center gap-x-2.5 gap-y-1', className)}
  >
    <Heading
      className={cn(
        'font-display font-extrabold text-[22px] uppercase tracking-wide',
        muted && 'text-muted-foreground',
      )}
    >
      {title}
    </Heading>
    {count !== undefined && count !== null && count !== '' && (
      <span className={'font-mono text-muted-foreground text-xs'}>{count}</span>
    )}
    <span aria-hidden={true} className={'h-px min-w-6 flex-1 bg-border'} />
    {children}
  </div>
);
