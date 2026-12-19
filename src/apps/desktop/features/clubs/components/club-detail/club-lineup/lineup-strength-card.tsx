import type { RosterPlayer } from '@/features/season/squads';
import { getLineupStrengthTiles } from '@/features/season/team-detail';
import {
  cn,
  getOverallRatingIndicatorClassName,
  getPositionGroupLabel,
} from '@/lib';
import { KICKER_CLASS } from '../club-detail-constants';

const MAX_RATING = 99;

type LineupStrengthCardProps = {
  starters: RosterPlayer[];
};

// Média do overall (na posição) dos titulares de cada setor.
export const LineupStrengthCard = ({ starters }: LineupStrengthCardProps) => {
  const tiles = getLineupStrengthTiles(starters);

  if (tiles.length === 0) return null;

  return (
    <section
      aria-labelledby={'lineup-strength-title'}
      className={'flex flex-col gap-3.5 rounded-2xl border p-4.5'}
    >
      <h2
        id={'lineup-strength-title'}
        className={
          'font-display font-extrabold text-xl uppercase tracking-wide'
        }
      >
        {'Força titular'}
      </h2>
      {tiles.map((tile) => {
        const value = Math.round(tile.average);

        return (
          <div key={tile.group} className={'flex flex-col gap-1.5'}>
            <span className={'flex items-baseline justify-between'}>
              <span className={KICKER_CLASS}>
                {getPositionGroupLabel(tile.group)}
              </span>
              <span
                className={
                  'font-display font-extrabold text-xl tabular-nums leading-none'
                }
              >
                {value}
              </span>
            </span>
            <span className={'h-1.5 overflow-hidden rounded-full bg-muted'}>
              <span
                className={cn(
                  'block h-full rounded-full',
                  getOverallRatingIndicatorClassName(value),
                )}
                style={{ width: `${(value / MAX_RATING) * 100}%` }}
              />
            </span>
          </div>
        );
      })}
    </section>
  );
};
