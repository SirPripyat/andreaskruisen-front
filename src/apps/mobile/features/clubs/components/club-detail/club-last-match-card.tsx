import { ChevronRightIcon } from 'lucide-react';
import { Link } from 'react-router';
import { TeamCrest } from '@/apps/mobile/components';
import type { ClubDetails } from '@/features/season/clubs';
import { cn, formatShortDate } from '@/lib';
import {
  BAND_CLASSES,
  CARD_CLASSES,
  formatPoints,
  LABEL_CLASSES,
  PILL_CLASSES,
  RESULT_META,
  sortByPlayedAtDesc,
} from './club-detail-constants';

type MatchSideProps = {
  name: string;
  crestUrl: string;
  score: number;
  isWinner: boolean;
};

const MatchSide = ({ name, crestUrl, score, isWinner }: MatchSideProps) => (
  <div className={'flex items-center gap-2.5'}>
    <TeamCrest crestUrl={crestUrl} className={'size-6.5'} />
    <span
      className={cn(
        'min-w-0 flex-1 truncate text-sm',
        isWinner ? 'font-bold' : 'font-medium',
      )}
    >
      {name}
    </span>
    <span
      className={cn(
        'w-6.5 text-right font-display font-extrabold text-[22px] leading-none tabular-nums',
        !isWinner && 'text-muted-foreground',
      )}
    >
      {score}
    </span>
  </div>
);

type ClubLastMatchCardProps = {
  club: ClubDetails;
};

// Mesmo desenho do DetailMatchCard do torneio, com o time no lado de cima.
export const ClubLastMatchCard = ({ club }: ClubLastMatchCardProps) => {
  const match = sortByPlayedAtDesc(club.lastMatches)[0];

  if (!match) return null;

  const meta = RESULT_META[match.result];

  return (
    <article className={CARD_CLASSES}>
      <span className={cn(LABEL_CLASSES, 'block truncate px-3.5 pt-2.5')}>
        {'Último jogo · '}
        {formatShortDate(match.playedAt)}
      </span>

      <div className={'flex flex-col gap-2 px-3.5 pt-2.5 pb-3'}>
        <MatchSide
          name={club.name}
          crestUrl={club.crestUrl}
          score={match.goalsFor}
          isWinner={match.goalsFor >= match.goalsAgainst}
        />
        <MatchSide
          name={match.opponent.name}
          crestUrl={match.opponent.crestUrl}
          score={match.goalsAgainst}
          isWinner={match.goalsAgainst >= match.goalsFor}
        />
      </div>

      <div className={BAND_CLASSES}>
        <span className={cn(PILL_CLASSES, meta.tile)}>
          <span className={'truncate'}>
            {meta.word} · {formatPoints(meta.points)}
          </span>
        </span>
        <Link
          to={`/clubs/${match.opponent.id}`}
          className={
            'inline-flex h-8 shrink-0 items-center gap-0.5 font-semibold text-accent text-sm active:opacity-70'
          }
        >
          {'Ver adversário'}
          <ChevronRightIcon className={'size-4'} />
        </Link>
      </div>
    </article>
  );
};
