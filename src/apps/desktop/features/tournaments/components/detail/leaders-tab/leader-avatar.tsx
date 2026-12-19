import type { GoalLeader } from '@/features/season/tournaments';
import { cn, getInitials } from '@/lib';

type LeaderAvatarProps = {
  leader: GoalLeader;
  className?: string;
};

export const LeaderAvatar = ({ leader, className }: LeaderAvatarProps) => (
  <span
    className={cn(
      'relative grid size-8 shrink-0 place-items-center overflow-hidden rounded-full bg-border font-semibold text-xs',
      className,
    )}
  >
    {getInitials(leader.player.name)}
    {leader.player.photoUrl && (
      <img
        src={leader.player.photoUrl}
        alt={''}
        className={'absolute inset-0 size-full object-cover'}
        onError={(event) => {
          event.currentTarget.style.display = 'none';
        }}
      />
    )}
  </span>
);
