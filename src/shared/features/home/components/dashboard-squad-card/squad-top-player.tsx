import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui';
import { cn, getInitials } from '@/lib';
import type { DashboardSquadPlayer } from '../../types';

type SquadTopPlayerProps = {
  player: DashboardSquadPlayer;
};

export const SquadTopPlayer = ({ player }: SquadTopPlayerProps) => (
  <div className={cn('flex items-center gap-3')}>
    <Avatar size={'lg'}>
      {player.photoUrl && (
        <AvatarImage src={player.photoUrl} alt={player.name} />
      )}
      <AvatarFallback
        className={'bg-foreground font-bold text-background text-xs'}
      >
        {getInitials(player.name)}
      </AvatarFallback>
    </Avatar>

    <div className={'flex min-w-0 flex-1 flex-col'}>
      <span className={'truncate font-semibold text-[13px]'}>
        {player.name}
      </span>

      <span className={'text-muted-foreground text-xs'}>
        {`Destaque · ${player.position}`}
      </span>
    </div>
    <span className={'font-display font-extrabold text-[28px] text-value'}>
      {Math.round(player.overallRating)}
    </span>
  </div>
);
