import type { PlayerPositionRating } from '@/features/admin/players';
import { cn, getOverallRatingClassName } from '@/lib';
import { PILL_CLASS, sortPositionRatings } from '../../../utils';
import { RatingBar } from '../rating-bar';

const HEAD_CLASS =
  'font-mono font-semibold text-[10px] text-muted-foreground uppercase tracking-[0.08em]';

type PositionsRankingProps = {
  positionRatings: PlayerPositionRating[];
};

export const PositionsRanking = ({
  positionRatings,
}: PositionsRankingProps) => (
  <div
    className={'min-w-0 flex-[999_1_480px] overflow-hidden rounded-2xl border'}
  >
    <div className={'flex items-center gap-4 border-b px-5 py-3'}>
      <span className={cn(HEAD_CLASS, 'w-12')}>{'Pos.'}</span>
      <span className={cn(HEAD_CLASS, 'flex-1')}>{'Rendimento'}</span>
      <span className={cn(HEAD_CLASS, 'w-23 text-right')}>
        {'Base + bônus'}
      </span>
      <span className={cn(HEAD_CLASS, 'w-11 text-right')}>{'OVR'}</span>
    </div>

    <ul>
      {sortPositionRatings(positionRatings).map((rating) => (
        <li
          key={rating.position}
          className={
            'flex items-center gap-4 border-muted border-b px-5 py-2.5 last:border-b-0'
          }
        >
          <span className={'w-12 font-mono font-semibold text-xs'}>
            {rating.position}
          </span>
          <span className={'flex min-w-0 flex-1 items-center gap-2.5'}>
            <RatingBar value={rating.overall} className={'flex-1'} />
            {rating.natural && (
              <span
                className={cn(
                  PILL_CLASS,
                  'h-5.5 bg-success-surface px-2 text-[11px] text-success',
                )}
              >
                {'Natural'}
              </span>
            )}
          </span>
          <span
            className={
              'w-23 text-right font-mono text-muted-foreground text-xs'
            }
          >
            {rating.bonus > 0
              ? `${rating.base} + ${rating.bonus}`
              : String(rating.base)}
          </span>
          <span className={'flex w-11 justify-end'}>
            <span
              className={cn(
                'grid h-6.5 min-w-9 place-items-center rounded-lg font-display font-extrabold text-[17px] tabular-nums leading-none',
                getOverallRatingClassName(rating.overall),
              )}
            >
              {rating.overall}
            </span>
          </span>
        </li>
      ))}
    </ul>
  </div>
);
