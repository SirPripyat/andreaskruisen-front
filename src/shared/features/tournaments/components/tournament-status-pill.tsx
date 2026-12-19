import {
  TOURNAMENT_STATUS_LABELS,
  TOURNAMENT_STATUS_PILL_CLASSES,
  type TournamentStatus,
} from '@/features/season/tournaments';
import { cn } from '@/lib';

type TournamentStatusPillProps = {
  status: TournamentStatus;
  className?: string;
};

export const TournamentStatusPill = ({
  status,
  className,
}: TournamentStatusPillProps) => (
  <span
    className={cn(
      'inline-flex h-5.5 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2 font-medium text-[11px]',
      TOURNAMENT_STATUS_PILL_CLASSES[status],
      className,
    )}
  >
    {status === 'live' && (
      <span className={'size-1.5 rounded-full bg-current'} />
    )}
    {TOURNAMENT_STATUS_LABELS[status]}
  </span>
);
