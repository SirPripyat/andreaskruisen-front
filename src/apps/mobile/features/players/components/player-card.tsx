import { ChevronRightIcon, EllipsisVerticalIcon, StarIcon } from 'lucide-react';
import { Link } from 'react-router';
import { PlayerPhoto } from '@/apps/mobile/components';
import { TeamCrest } from '@/components';
import { Button } from '@/components/ui';
import type { PlayerListItem } from '@/features/admin/players';
import {
  calculateAge,
  cn,
  getPositionGroupTextClassName,
  PREFERRED_FOOT_LABELS,
} from '@/lib';
import { useUserStore } from '@/stores';

type PlayerCardProps = {
  player: PlayerListItem;
  onOpenActions: (player: PlayerListItem) => void;
};

export const PlayerCard = ({ player, onOpenActions }: PlayerCardProps) => {
  const { user } = useUserStore();
  const isMine = Boolean(user?.teamId) && user?.teamId === player.team.id;

  const positions = player.positions.map(({ position }) => position);
  const primaryPosition = positions[0];

  return (
    <article
      className={
        'relative overflow-hidden rounded-2xl border bg-card transition-colors active:bg-accent/5'
      }
    >
      <div className={'flex items-center gap-3.5 py-3.5 pr-1 pl-3.5'}>
        <PlayerPhoto
          name={player.name}
          photoUrl={player.photoUrl}
          overall={player.latestRating?.overallRating}
        />

        <Link
          to={`/players/${player.id}`}
          className={
            'flex min-w-0 flex-1 flex-col gap-0.5 after:absolute after:inset-0'
          }
        >
          <span className={'truncate font-semibold text-base leading-tight'}>
            {player.name}
          </span>
          <span className={'truncate font-mono text-muted-foreground text-xs'}>
            {primaryPosition && (
              <span
                className={cn(
                  'font-semibold',
                  getPositionGroupTextClassName(primaryPosition),
                )}
              >
                {positions.join(' ')}
              </span>
            )}
            {primaryPosition && ' · '}
            {calculateAge(player.birthdate)} anos ·{' '}
            {PREFERRED_FOOT_LABELS[player.preferredFoot]}
          </span>
        </Link>

        <Button
          variant={'unstyled'}
          type={'button'}
          aria-label={`Ações para ${player.name}`}
          onClick={() => onOpenActions(player)}
          className={
            'relative z-10 grid size-11 shrink-0 place-items-center rounded-full text-muted-foreground active:bg-muted'
          }
        >
          <EllipsisVerticalIcon className={'size-5'} />
        </Button>
      </div>

      <div
        className={cn(
          'flex items-center gap-2.5 border-t px-3.5 py-2.5',
          isMine ? 'bg-accent/5' : 'bg-background/60',
        )}
      >
        {isMine && (
          <span
            className={
              'inline-flex h-6 shrink-0 items-center rounded-full bg-accent-surface px-2.5 font-semibold text-[11px] text-accent'
            }
          >
            {'Seu elenco'}
          </span>
        )}
        <TeamCrest size={'sm'} crestUrl={player.team.crestUrl} />
        <span className={'min-w-0 flex-1 truncate text-[13px]'}>
          <span className={'font-semibold'}>{player.team.name}</span>
          <span className={'text-muted-foreground'}>
            {' · '}
            {player.nationality.name}
          </span>
        </span>
        {player.isFavorite && (
          <StarIcon
            aria-label={'Favorito'}
            className={'size-4 shrink-0 fill-value text-value'}
          />
        )}
        <ChevronRightIcon
          aria-hidden={true}
          className={'size-4 shrink-0 text-muted-foreground'}
        />
      </div>
    </article>
  );
};
