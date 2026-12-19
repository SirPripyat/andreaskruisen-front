import { CheckIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import {
  TOURNAMENT_STATUS_CHIP_CLASSES,
  TOURNAMENT_STATUS_LABELS,
  type TournamentStatus,
} from '@/features/season/tournaments';
import { cn } from '@/lib';

type TournamentStatusChipProps = {
  status: TournamentStatus;
  // Substitui o rótulo padrão (ex.: nome da fase atual no card).
  children?: ReactNode;
  className?: string;
};

export const TournamentStatusChip = ({
  status,
  children,
  className,
}: TournamentStatusChipProps) => (
  <span
    className={cn(
      'inline-flex h-6.5 items-center gap-1.5 rounded-full px-2.5 font-semibold text-xs',
      TOURNAMENT_STATUS_CHIP_CLASSES[status],
      className,
    )}
  >
    {status === 'live' && (
      <span
        className={
          'size-1.5 shrink-0 animate-pulse rounded-full bg-accent ring-3 ring-accent/20'
        }
      />
    )}
    {status === 'done' && (
      <CheckIcon className={'size-3 shrink-0'} strokeWidth={3} />
    )}
    {children ?? TOURNAMENT_STATUS_LABELS[status]}
  </span>
);
