import { ArrowRightIcon } from 'lucide-react';
import { Link } from 'react-router';
import { OverallRatingBadge, TeamCrest } from '@/components';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui';
import type { toPlayerMoves } from '@/features/season/transfers';

type PlayerMoveItemProps = {
  move: ReturnType<typeof toPlayerMoves>[number];
};

export const PlayerMoveItem = ({
  move: { player, from, to },
}: PlayerMoveItemProps) => (
  <li className={'flex min-h-9 items-center gap-2.5'}>
    <Link
      to={`/players/${player.id}`}
      className={'flex min-w-0 flex-1 items-center gap-2.5 hover:underline'}
    >
      <Avatar>
        <AvatarImage src={player.photoUrl} alt={''} />
        <AvatarFallback className={'font-bold text-xs'}>
          {player.name.charAt(0)}
        </AvatarFallback>
      </Avatar>
      <span className={'truncate font-semibold text-sm'}>{player.name}</span>
    </Link>

    <OverallRatingBadge rating={player.overall} />

    <span
      role={'img'}
      aria-label={`De ${from.name} para ${to.name}`}
      className={'flex shrink-0 items-center gap-1.5'}
    >
      <TeamCrest size={'sm'} crestUrl={from.crestUrl} />
      <ArrowRightIcon
        aria-hidden={true}
        className={'size-3.5 text-accent'}
        strokeWidth={2.25}
      />
      <TeamCrest size={'sm'} crestUrl={to.crestUrl} />
    </span>
  </li>
);
