import type { PlayerPositionRating } from '@/features/admin/players';
import { cn, getOverallRatingClassName } from '@/lib';
import { KICKER_CLASS, PITCH_ROW_COLUMNS, PITCH_ROWS } from '../../../utils';

type PositionsPitchProps = {
  positionRatings: PlayerPositionRating[];
};

export const PositionsPitch = ({ positionRatings }: PositionsPitchProps) => {
  const ratingByPosition = new Map(
    positionRatings.map((rating) => [rating.position, rating]),
  );
  const tiles = PITCH_ROWS.flatMap((row) =>
    row.positions.flatMap((position, index) => {
      const rating = ratingByPosition.get(position);
      const left = PITCH_ROW_COLUMNS[row.positions.length]?.[index];

      return rating && left !== undefined
        ? [{ ...rating, left, top: row.top }]
        : [];
    }),
  );

  return (
    <div
      className={
        'flex w-full max-w-100 flex-[1_1_320px] flex-col gap-3 rounded-2xl border p-5'
      }
    >
      <span className={KICKER_CLASS}>{'Em campo'}</span>

      <div
        className={
          'relative aspect-3/4 w-full overflow-hidden rounded-[14px] border border-success/25 bg-success/5'
        }
      >
        <svg
          viewBox={'0 0 100 133'}
          preserveAspectRatio={'none'}
          className={'absolute inset-0 size-full text-success/30'}
          fill={'none'}
          stroke={'currentColor'}
          strokeWidth={0.6}
          aria-hidden={'true'}
        >
          <rect x={3} y={3} width={94} height={127} rx={1} />
          <line x1={3} y1={66.5} x2={97} y2={66.5} />
          <circle cx={50} cy={66.5} r={10} />
          <rect x={25} y={3} width={50} height={16} />
          <rect x={39} y={3} width={22} height={6} />
          <rect x={25} y={114} width={50} height={16} />
          <rect x={39} y={124} width={22} height={6} />
        </svg>

        {tiles.map((tile) => (
          <span
            key={tile.position}
            className={cn(
              '-translate-x-1/2 -translate-y-1/2 absolute flex h-10.5 w-13.5 flex-col items-center justify-center rounded-[10px]',
              getOverallRatingClassName(tile.overall),
              tile.natural
                ? 'border-2 border-current'
                : 'border border-transparent',
            )}
            style={{ left: `${tile.left}%`, top: `${tile.top}%` }}
          >
            <span
              className={'font-mono font-semibold text-[9px] tracking-[0.06em]'}
            >
              {tile.position}
            </span>
            <span
              className={
                'font-display font-extrabold text-[19px] tabular-nums leading-none'
              }
            >
              {tile.overall}
            </span>
          </span>
        ))}
      </div>

      <span className={'text-muted-foreground text-xs'}>
        {'Contorno = posição natural do jogador'}
      </span>
    </div>
  );
};
