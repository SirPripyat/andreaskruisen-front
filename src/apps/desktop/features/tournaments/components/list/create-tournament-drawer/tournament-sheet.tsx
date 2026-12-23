import type { ReactNode } from 'react';
import type { TournamentFormat } from '@/features/season/tournaments';
import { cn } from '@/lib';
import { TOURNAMENT_FORMAT_ICONS } from '@/shared/features/tournaments';

type TournamentSheetProps = {
  format: TournamentFormat;
  name: string;
  subtitle: string;
  // Cabeçalho menor na etapa de elenco, onde a ficha tem mais conteúdo.
  compact?: boolean;
  note?: string;
  children: ReactNode;
};

export const TournamentSheet = ({
  format,
  name,
  subtitle,
  compact = false,
  note,
  children,
}: TournamentSheetProps) => {
  const Icon = TOURNAMENT_FORMAT_ICONS[format];
  const displayName = name.trim() || 'Novo torneio';

  return (
    <aside
      aria-label={'Ficha do torneio'}
      className={'sticky top-0 flex flex-col gap-4'}
    >
      <span
        className={
          'font-mono font-semibold text-[11px] text-muted-foreground uppercase tracking-[0.12em]'
        }
      >
        {'Ficha do torneio'}
      </span>
      <div
        className={
          'flex flex-col gap-4.5 rounded-[18px] border bg-background/50 p-5'
        }
      >
        <div className={'flex items-center gap-3.5'}>
          <span
            className={cn(
              'grid shrink-0 place-items-center rounded-xl bg-accent-surface text-accent',
              compact ? 'size-11' : 'size-13',
            )}
          >
            <Icon className={compact ? 'size-5' : 'size-5.5'} />
          </span>
          <div className={'flex min-w-0 flex-col gap-1'}>
            <span
              className={cn(
                'break-words font-display font-extrabold uppercase leading-none',
                compact ? 'text-xl' : 'text-2xl',
                !name.trim() && 'text-muted-foreground',
              )}
            >
              {displayName}
            </span>
            <span className={'font-mono text-muted-foreground text-xs'}>
              {subtitle}
            </span>
          </div>
        </div>
        {children}
      </div>
      {note && (
        <p className={'text-muted-foreground text-xs leading-normal'}>{note}</p>
      )}
    </aside>
  );
};
