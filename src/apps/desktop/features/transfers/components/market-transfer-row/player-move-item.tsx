import { ArrowRightIcon } from 'lucide-react';
import { Link } from 'react-router';
import {
  OverallChip,
  PlayerAvatar,
} from '@/apps/desktop/features/players/components';
import { TeamCrest } from '@/components';
import type { toPlayerMoves } from '@/features/season/transfers';

type PlayerMoveItemProps = {
  move: ReturnType<typeof toPlayerMoves>[number];
};

export const PlayerMoveItem = ({
  move: { player, from, to },
}: PlayerMoveItemProps) => (
  <li className={'flex min-h-11 items-center gap-3'}>
    <Link
      to={`/players/${player.id}`}
      className={'flex min-w-0 flex-1 items-center gap-3 hover:underline'}
    >
      <PlayerAvatar name={player.name} photoUrl={player.photoUrl} />
      <span className={'truncate font-semibold text-sm'}>{player.name}</span>
    </Link>

    <OverallChip rating={player.overall} />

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
