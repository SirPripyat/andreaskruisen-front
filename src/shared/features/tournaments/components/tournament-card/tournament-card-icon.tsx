import { TOURNAMENT_STATUS_TILE_CLASSES } from '@/features/season/tournaments';
import { cn } from '@/lib';
import { TournamentFormatIcon } from '../tournament-format-icon';
import { useTournamentCard } from './tournament-card-context';

type TournamentCardIconProps = {
  className?: string;
};

export const TournamentCardIcon = ({ className }: TournamentCardIconProps) => {
  const { tournament, status } = useTournamentCard();

  return (
    <div
      className={cn(
        'grid size-11 shrink-0 place-items-center rounded-xl',
        TOURNAMENT_STATUS_TILE_CLASSES[status],
        className,
      )}
    >
      <TournamentFormatIcon format={tournament.format} className={'size-5.5'} />
    </div>
  );
};
