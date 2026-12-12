import { Link } from 'react-router';
import { TeamCrest } from '@/apps/mobile/components';
import { Progress } from '@/components/ui';
import type { ClubWithRatings } from '@/features/season/clubs';
import {
  cn,
  getOverallRatingClassName,
  getOverallRatingIndicatorClassName,
} from '@/lib';

type RatingKey =
  | 'averageAttackRating'
  | 'averageMidfieldRating'
  | 'averageDefenseRating';

const RATING_BARS: { key: RatingKey; label: string }[] = [
  { key: 'averageAttackRating', label: 'ATA' },
  { key: 'averageMidfieldRating', label: 'MEI' },
  { key: 'averageDefenseRating', label: 'DEF' },
];

type OverallTileProps = {
  rating: number | null;
};

const OverallTile = ({ rating }: OverallTileProps) => {
  const value = rating === null ? null : Math.round(rating);

  return (
    <span
      className={cn(
        'flex size-12 shrink-0 flex-col items-center justify-center rounded-xl',
        value === null
          ? 'bg-muted text-muted-foreground'
          : getOverallRatingClassName(value),
      )}
    >
      <span
        className={
          'font-display font-extrabold text-2xl leading-none tabular-nums'
        }
      >
        {value ?? '-'}
      </span>
      <span className={'font-mono font-semibold text-[9px] tracking-[0.08em]'}>
        {'OVR'}
      </span>
    </span>
  );
};

type ClubCardProps = {
  club: ClubWithRatings;
};

export const ClubCard = ({ club }: ClubCardProps) => (
  <article
    className={
      'relative overflow-hidden rounded-2xl border bg-card transition-colors active:bg-accent/5'
    }
  >
    <div className={'flex items-center gap-3 p-3.5'}>
      <span
        className={
          'grid size-11 shrink-0 place-items-center rounded-xl bg-muted'
        }
      >
        <TeamCrest crestUrl={club.crestUrl} className={'size-7.5'} />
      </span>

      <Link
        to={`/clubs/${club.id}`}
        className={
          'flex min-w-0 flex-1 flex-col gap-0.5 after:absolute after:inset-0'
        }
      >
        <span className={'truncate font-semibold text-base leading-tight'}>
          {club.name}
        </span>
        <span className={'truncate font-mono text-muted-foreground text-xs'}>
          {club.league.name} · {club.formation ?? 'Sem formação'}
        </span>
      </Link>

      <OverallTile rating={club.averageOverallRating} />
    </div>

    <div
      className={
        'grid grid-cols-3 gap-3.5 border-t bg-background/60 px-3.5 pt-2.5 pb-3'
      }
    >
      {RATING_BARS.map(({ key, label }) => {
        const value = club[key];

        return (
          <div key={key} className={'flex flex-col gap-1.5'}>
            <div
              className={
                'flex items-center justify-between font-mono text-[11px] text-muted-foreground'
              }
            >
              <span>{label}</span>
              <span className={'font-semibold text-foreground tabular-nums'}>
                {value ?? '-'}
              </span>
            </div>
            <Progress
              value={value ?? 0}
              className={'h-1'}
              indicatorClassName={
                value === null
                  ? 'bg-muted-foreground/30'
                  : getOverallRatingIndicatorClassName(value)
              }
            />
          </div>
        );
      })}
    </div>
  </article>
);
