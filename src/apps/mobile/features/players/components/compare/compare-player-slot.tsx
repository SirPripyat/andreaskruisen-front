import { PlayerPhoto } from '@/apps/mobile/components';
import { Button } from '@/components/ui';
import type { PlayerDetail } from '@/features/season/players';
import { cn, getOverallRatingIndicatorClassName } from '@/lib';
import { CompareSlotMarker } from '@/shared/features/players';
import { getShortName } from '../../utils';

type ComparePlayerSlotProps = {
  player: PlayerDetail;
  index: number;
  onPress: () => void;
};

export const ComparePlayerSlot = ({
  player,
  index,
  onPress,
}: ComparePlayerSlotProps) => {
  const overall = player.latestRating
    ? Math.round(player.latestRating.overallRating)
    : null;
  const position =
    (player.positions.find(({ isPrimary }) => isPrimary) ?? player.positions[0])
      ?.position ?? null;

  return (
    <Button
      variant={'unstyled'}
      type={'button'}
      aria-label={`${player.name}, trocar jogador`}
      onClick={onPress}
      className={
        'flex min-w-0 flex-col items-center gap-1.5 rounded-2xl px-1 py-2.5 active:bg-muted'
      }
    >
      <span className={'relative'}>
        <PlayerPhoto name={player.name} photoUrl={player.photoUrl} />
        <CompareSlotMarker
          index={index}
          size={'sm'}
          className={'-right-1 -bottom-1 absolute ring-2 ring-background'}
        />
      </span>
      <span
        className={
          'max-w-full truncate font-display font-extrabold text-[17px] uppercase leading-none'
        }
      >
        {getShortName(player.name)}
      </span>
      <span className={'flex items-center gap-1.5'}>
        {overall !== null && (
          <span
            className={cn(
              'inline-grid h-6 min-w-8.5 place-items-center rounded-lg px-1 font-display font-extrabold text-[18px] text-accent-foreground leading-none',
              getOverallRatingIndicatorClassName(overall),
            )}
          >
            {overall}
          </span>
        )}
        {position && (
          <span
            className={
              'font-mono font-semibold text-[10px] text-muted-foreground uppercase tracking-[0.08em]'
            }
          >
            {position}
          </span>
        )}
      </span>
    </Button>
  );
};
