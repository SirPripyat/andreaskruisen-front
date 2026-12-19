import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui';
import type { GoalLeader } from '@/features/season/tournaments';
import { cn, getInitials } from '@/lib';

type ScorerLineProps = {
  leader: GoalLeader;
  rank: number;
  isMine: boolean;
};

export const ScorerLine = ({ leader, rank, isMine }: ScorerLineProps) => (
  <li
    className={cn(
      'flex items-center gap-3 border-b px-4 py-2.5 last:border-b-0',
      isMine && 'bg-accent-surface/70',
    )}
  >
    <span
      className={cn(
        'w-5 font-black font-display text-xl',
        rank === 1 ? 'text-value' : 'text-muted-foreground',
      )}
    >
      {rank}
    </span>
    <Avatar size={'lg'} className={'shrink-0'}>
      <AvatarImage src={leader.player.photoUrl} alt={''} />
      <AvatarFallback className={'font-semibold text-xs'}>
        {getInitials(leader.player.name)}
      </AvatarFallback>
    </Avatar>

    <span className={'flex min-w-0 flex-1 flex-col'}>
      <span className={'truncate font-semibold text-sm'}>
        {leader.player.name}
      </span>
      <span className={'truncate text-muted-foreground text-xs'}>
        {leader.team.name}
      </span>
    </span>
    <span className={'flex items-baseline gap-1'}>
      <span className={'font-display font-extrabold text-2xl'}>
        {leader.count}
      </span>
      <span className={'text-[11px] text-muted-foreground'}>{'gols'}</span>
    </span>
  </li>
);
