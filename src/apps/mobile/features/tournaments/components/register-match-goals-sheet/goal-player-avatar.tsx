import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui';
import type { MatchPlayerOption } from '@/features/season/tournaments';
import { cn } from '@/lib';
import { GOAL_SIDE_TONE, type GoalSide } from './goal-side';

const getInitials = (name: string) => {
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.charAt(0) ?? '';
  const last = parts.length > 1 ? parts[parts.length - 1].charAt(0) : '';

  return `${first}${last}`.toUpperCase();
};

type GoalPlayerAvatarProps = {
  player: MatchPlayerOption;
  side: GoalSide;
};

export const GoalPlayerAvatar = ({ player, side }: GoalPlayerAvatarProps) => (
  <Avatar size={'lg'} className={'shrink-0'}>
    <AvatarImage src={player.photoUrl} alt={''} />
    <AvatarFallback
      className={cn('font-mono font-semibold text-xs', GOAL_SIDE_TONE[side])}
    >
      {getInitials(player.name)}
    </AvatarFallback>
  </Avatar>
);
