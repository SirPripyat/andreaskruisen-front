import {
  ChevronRightIcon,
  GitCompareArrowsIcon,
  StarIcon,
  UserIcon,
} from 'lucide-react';
import { Link } from 'react-router';
import {
  BottomSheet,
  BottomSheetBody,
  BottomSheetHeader,
  PlayerPhoto,
} from '@/apps/mobile/components';
import type { SheetHandle } from '@/components/ui';
import { Button } from '@/components/ui';
import type { PlayerListItem, PlayerRating } from '@/features/admin/players';
import { useAddFavorite, useRemoveFavorite } from '@/features/season/favorites';
import { getPlayerComparePath } from '@/features/season/players';
import {
  calculateAge,
  cn,
  getOverallRatingTextClassName,
  getPositionGroupTextClassName,
  PREFERRED_FOOT_LABELS,
} from '@/lib';
import { NegotiateButton } from '@/shared/features/players';

const ACTION_ROW_CLASSES =
  'flex min-h-13 w-full items-center gap-3 px-4 text-left font-medium text-[15px] active:bg-muted disabled:opacity-50 [&_svg]:size-5 [&_svg]:shrink-0';

const FACE_STATS: { key: keyof PlayerRating; label: string }[] = [
  { key: 'pac', label: 'PAC' },
  { key: 'sho', label: 'SHO' },
  { key: 'pas', label: 'PAS' },
  { key: 'dri', label: 'DRI' },
  { key: 'def', label: 'DEF' },
  { key: 'phy', label: 'PHY' },
];

type FavoriteRowProps = {
  player: PlayerListItem;
  onDone: () => void;
};

const FavoriteRow = ({ player, onDone }: FavoriteRowProps) => {
  const { mutate: addFavorite, isPending: isAdding } = useAddFavorite();
  const { mutate: removeFavorite, isPending: isRemoving } = useRemoveFavorite();

  const toggle = () => {
    const mutate = player.isFavorite ? removeFavorite : addFavorite;
    mutate(player.id, { onSuccess: onDone });
  };

  return (
    <Button
      variant={'unstyled'}
      type={'button'}
      aria-pressed={player.isFavorite}
      disabled={isAdding || isRemoving}
      onClick={toggle}
      className={ACTION_ROW_CLASSES}
    >
      <StarIcon
        className={cn(
          player.isFavorite ? 'fill-value text-value' : 'text-muted-foreground',
        )}
      />
      {player.isFavorite ? 'Remover dos favoritos' : 'Favoritar'}
    </Button>
  );
};

type PlayerActionsContentProps = {
  player: PlayerListItem;
  onClose: () => void;
};

const PlayerActionsContent = ({
  player,
  onClose,
}: PlayerActionsContentProps) => {
  const positions = player.positions.map(({ position }) => position);
  const primaryPosition = positions[0];
  const rating = player.latestRating;

  return (
    <>
      <BottomSheetHeader title={'Jogador'} />

      <BottomSheetBody className={'flex flex-col gap-4 pb-4'}>
        <div className={'overflow-hidden rounded-2xl border bg-card'}>
          <div className={'flex items-center gap-3.5 p-3.5'}>
            <PlayerPhoto
              name={player.name}
              photoUrl={player.photoUrl}
              overall={player.latestRating?.overallRating}
              size={'lg'}
            />
            <div className={'flex min-w-0 flex-1 flex-col gap-0.5'}>
              <span className={'truncate font-semibold text-lg leading-tight'}>
                {player.name}
              </span>
              <span
                className={'truncate font-mono text-muted-foreground text-xs'}
              >
                {primaryPosition && (
                  <span
                    className={cn(
                      'font-semibold',
                      getPositionGroupTextClassName(primaryPosition),
                    )}
                  >
                    {positions.join(' ')}
                    {' · '}
                  </span>
                )}
                {calculateAge(player.birthdate)} anos ·{' '}
                {PREFERRED_FOOT_LABELS[player.preferredFoot]}
              </span>
              <span className={'truncate text-[13px]'}>
                <span className={'font-semibold'}>{player.team.name}</span>
                <span className={'text-muted-foreground'}>
                  {' · '}
                  {player.nationality.name}
                </span>
              </span>
            </div>
          </div>

          {rating && (
            <dl className={'grid grid-cols-6 border-t bg-background/60'}>
              {FACE_STATS.map((stat) => {
                const value = rating[stat.key];
                const numeric = typeof value === 'number' ? value : null;

                return (
                  <div
                    key={stat.key}
                    className={'flex flex-col items-center gap-0.5 py-2.5'}
                  >
                    <dt
                      className={
                        'font-mono text-[10px] text-muted-foreground tracking-wider'
                      }
                    >
                      {stat.label}
                    </dt>
                    <dd
                      className={cn(
                        'font-display font-extrabold text-xl leading-none',
                        numeric !== null &&
                          getOverallRatingTextClassName(numeric),
                      )}
                    >
                      {numeric ?? '—'}
                    </dd>
                  </div>
                );
              })}
            </dl>
          )}
        </div>

        <div
          className={
            'flex flex-col divide-y overflow-hidden rounded-2xl border'
          }
        >
          <Link
            to={`/players/${player.id}`}
            onClick={onClose}
            className={ACTION_ROW_CLASSES}
          >
            <UserIcon className={'text-muted-foreground'} />
            <span className={'flex-1'}>{'Ver ficha completa'}</span>
            <ChevronRightIcon className={'size-4! text-muted-foreground'} />
          </Link>
          <Link
            to={getPlayerComparePath([player.id])}
            onClick={onClose}
            className={ACTION_ROW_CLASSES}
          >
            <GitCompareArrowsIcon className={'text-muted-foreground'} />
            <span className={'flex-1'}>{'Comparar'}</span>
            <ChevronRightIcon className={'size-4! text-muted-foreground'} />
          </Link>
          <FavoriteRow player={player} onDone={onClose} />
        </div>

        <NegotiateButton
          playerId={player.id}
          team={player.team}
          fullWidth
          className={'h-12 rounded-xl font-bold text-[15px]'}
        />
      </BottomSheetBody>
    </>
  );
};

type PlayerActionsSheetProps = {
  // Abre com `handle.openWithPayload(player)`.
  handle: SheetHandle<PlayerListItem>;
};

export const PlayerActionsSheet = ({ handle }: PlayerActionsSheetProps) => (
  <BottomSheet handle={handle}>
    {(player) =>
      player && (
        <PlayerActionsContent player={player} onClose={() => handle.close()} />
      )
    }
  </BottomSheet>
);
