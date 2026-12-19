import { Link } from 'react-router';
import { TeamCrest } from '@/components';
import type { ClubWithRatings } from '@/features/season/clubs';
import { cn, getOverallRatingClassName } from '@/lib';
import { ClubRatingBar } from './club-rating-bar';

type RatingKey =
  | 'averageAttackRating'
  | 'averageMidfieldRating'
  | 'averageDefenseRating';

const RATING_BARS: { key: RatingKey; label: string }[] = [
  { key: 'averageAttackRating', label: 'ATA' },
  { key: 'averageMidfieldRating', label: 'MEI' },
  { key: 'averageDefenseRating', label: 'DEF' },
];

export const MY_CLUB_PILL_CLASS =
  'inline-flex h-5 shrink-0 items-center whitespace-nowrap rounded-full bg-accent-surface px-2 font-semibold text-[11px] text-accent';

type OverallTileProps = {
  rating: number | null;
};

const OverallTile = ({ rating }: OverallTileProps) => {
  const value = rating === null ? null : Math.round(rating);

  return (
    <span
      className={cn(
        'flex size-13 shrink-0 flex-col items-center justify-center gap-0.5 rounded-xl',
        value === null
          ? 'bg-muted text-muted-foreground'
          : getOverallRatingClassName(value),
      )}
    >
      <span
        className={
          'font-display font-extrabold text-[26px] leading-none tabular-nums'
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
  isMine: boolean;
};

export const ClubCard = ({ club, isMine }: ClubCardProps) => (
  <article
    className={cn(
      'relative flex flex-col overflow-hidden rounded-2xl border bg-card transition-colors hover:border-border-strong hover:bg-surface-raised/40',
      isMine && 'border-accent/45',
    )}
  >
    <div className={'flex items-center gap-3.5 p-4.5'}>
      <span
        className={
          'grid size-12 shrink-0 place-items-center rounded-xl bg-muted'
        }
      >
        <TeamCrest size={'md'} crestUrl={club.crestUrl} />
      </span>

      <Link
        to={`/teams/${club.id}`}
        className={
          'flex min-w-0 flex-1 flex-col gap-0.75 after:absolute after:inset-0'
        }
      >
        <span className={'flex min-w-0 items-center gap-2'}>
          <span className={'truncate font-semibold text-[17px] leading-tight'}>
            {club.name}
          </span>
          {isMine && <span className={MY_CLUB_PILL_CLASS}>{'Seu time'}</span>}
        </span>
        <span className={'truncate font-mono text-muted-foreground text-xs'}>
          {club.league.name} · {club.formation ?? 'Sem formação'}
        </span>
      </Link>

      <OverallTile rating={club.averageOverallRating} />
    </div>

    <div
      className={
        'mt-auto grid grid-cols-3 gap-3.5 border-t bg-background/50 px-4.5 pt-2.5 pb-3.5'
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
            <ClubRatingBar value={value} />
          </div>
        );
      })}
    </div>
  </article>
);
