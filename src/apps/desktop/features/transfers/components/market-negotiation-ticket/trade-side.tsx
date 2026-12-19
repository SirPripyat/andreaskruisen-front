import { Link } from 'react-router';
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarImage,
} from '@/components/ui';
import type { NegotiationPlayerSummary } from '@/features/season/negotiations';
import { cn } from '@/lib';

type TradeSideProps = {
  label: string;
  labelClassName: string;
  players: NegotiationPlayerSummary[];
  align: 'start' | 'end';
};

export const TradeSide = ({
  label,
  labelClassName,
  players,
  align,
}: TradeSideProps) => (
  <div
    className={cn(
      'flex min-w-0 items-center gap-2.5',
      align === 'end' && 'flex-row-reverse',
    )}
  >
    {players.length > 0 && (
      <AvatarGroup className={'shrink-0'}>
        {players.map((player) => (
          <Avatar key={player.id} size={'lg'}>
            <AvatarImage src={player.photoUrl} alt={player.name} />
            <AvatarFallback>{player.name.charAt(0)}</AvatarFallback>
          </Avatar>
        ))}
      </AvatarGroup>
    )}
    <div
      className={cn(
        'flex min-w-0 flex-1 flex-col gap-1',
        align === 'end' && 'items-end text-right',
      )}
    >
      <span
        className={cn(
          'font-mono font-semibold text-[10px] uppercase tracking-widest',
          labelClassName,
        )}
      >
        {label}
      </span>
      {players.length > 0 ? (
        players.map((player) => (
          <Link
            key={player.id}
            to={`/players/${player.id}`}
            className={'w-full truncate font-semibold text-sm hover:underline'}
          >
            {player.name}
          </Link>
        ))
      ) : (
        <span className={'text-[13px] text-muted-foreground italic'}>
          {'Somente dinheiro'}
        </span>
      )}
    </div>
  </div>
);
