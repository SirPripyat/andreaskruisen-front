import { ArrowRightIcon } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui';
import { getInitials } from '@/lib';
import type { PlayerMovement } from '../../utils';

type PlayerMovementRowProps = {
  movement: PlayerMovement;
};

export const PlayerMovementRow = ({
  movement: { player, from, to },
}: PlayerMovementRowProps) => (
  <li className={'flex items-center gap-3 py-2.5'}>
    <Avatar size={'lg'}>
      <AvatarImage src={player.photoUrl} alt={player.name} />
      <AvatarFallback className={'font-bold text-xs'}>
        {getInitials(player.name)}
      </AvatarFallback>
    </Avatar>
    <div
      className={
        'flex min-w-0 flex-1 flex-col md:flex-row md:items-center md:gap-3'
      }
    >
      <span className={'truncate font-semibold text-sm md:flex-1'}>
        {player.name}
      </span>
      <span
        className={
          'flex min-w-0 items-center gap-1.5 text-muted-foreground text-xs'
        }
      >
        <span className={'truncate'}>{from.name}</span>
        <ArrowRightIcon
          className={'size-3.5 shrink-0 text-accent'}
          aria-label={'para'}
        />
        <b className={'truncate text-foreground'}>{to.name}</b>
      </span>
    </div>
  </li>
);
