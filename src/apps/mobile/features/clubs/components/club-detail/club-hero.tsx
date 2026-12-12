import { UserIcon } from 'lucide-react';
import { TeamCrest } from '@/apps/mobile/components';
import type { ClubDetails } from '@/features/season/clubs';
import { cn, getOverallRatingClassName } from '@/lib';
import {
  BAND_CLASSES,
  CARD_CLASSES,
  LABEL_CLASSES,
  PILL_CLASSES,
  RESULT_META,
  sortByPlayedAtDesc,
} from './club-detail-constants';

const FORM_LENGTH = 5;

type ClubHeroProps = {
  club: ClubDetails;
  managerName: string | null;
};

// Mesmo cartão do TournamentHero: identidade no topo e faixas de estado
// (treinador, forma, aproveitamento) logo abaixo.
export const ClubHero = ({ club, managerName }: ClubHeroProps) => {
  const overall =
    club.averageOverallRating === null
      ? null
      : Math.round(club.averageOverallRating);
  const form = sortByPlayedAtDesc(club.lastMatches)
    .slice(0, FORM_LENGTH)
    .reverse();
  const campaign = club.seasonCampaign;
  const maxPoints = campaign ? campaign.games * 3 : 0;

  return (
    <article className={CARD_CLASSES}>
      <div className={'flex items-center gap-3 p-3.5'}>
        <TeamCrest crestUrl={club.crestUrl} className={'size-14'} />

        <div className={'flex min-w-0 flex-1 flex-col gap-1'}>
          <h1
            className={
              'truncate font-display font-extrabold text-[28px] uppercase leading-none tracking-wide'
            }
          >
            {club.name}
          </h1>
          <span className={'truncate font-mono text-muted-foreground text-xs'}>
            {club.league.name} · {club.formation ?? 'Sem formação'}
          </span>
        </div>

        {overall !== null && (
          <div
            className={cn(
              'flex size-13 shrink-0 flex-col items-center justify-center rounded-xl',
              getOverallRatingClassName(overall),
            )}
          >
            <span
              className={
                'font-display font-extrabold text-2xl leading-none tabular-nums'
              }
            >
              {overall}
            </span>
            <span
              className={'font-mono font-semibold text-[9px] tracking-wider'}
            >
              {'OVR'}
            </span>
          </div>
        )}
      </div>

      <div className={BAND_CLASSES}>
        {managerName ? (
          <span className={cn(PILL_CLASSES, 'bg-success-surface text-success')}>
            <UserIcon className={'size-3.5 shrink-0'} />
            <span className={'truncate'}>{managerName}</span>
          </span>
        ) : (
          <span
            className={cn(
              PILL_CLASSES,
              'border border-border-strong border-dashed text-muted-foreground',
            )}
          >
            {'Sem treinador'}
          </span>
        )}
        {campaign && (
          <span
            className={
              'shrink-0 font-mono text-muted-foreground text-xs tabular-nums'
            }
          >
            {campaign.games} {campaign.games === 1 ? 'jogo' : 'jogos'}
          </span>
        )}
      </div>

      {form.length > 0 && (
        <div className={BAND_CLASSES}>
          <span className={LABEL_CLASSES}>{'Forma'}</span>
          <span className={'flex gap-1'}>
            {form.map((match) => (
              <span
                key={match.matchId}
                title={`${RESULT_META[match.result].word} vs ${match.opponent.name} ${match.goalsFor}-${match.goalsAgainst}`}
                className={cn(
                  'grid size-5.5 place-items-center rounded-md font-mono font-semibold text-[11px]',
                  RESULT_META[match.result].tile,
                )}
              >
                {match.result}
              </span>
            ))}
          </span>
        </div>
      )}

      {campaign && (
        <div className={'flex flex-col gap-1.5 border-t px-3.5 py-3'}>
          <div className={'flex items-baseline justify-between gap-2'}>
            <span className={LABEL_CLASSES}>{'Aproveitamento'}</span>
            <span className={'font-mono font-semibold text-xs tabular-nums'}>
              {Math.round(campaign.pointsPercentage)}%{' '}
              <span className={'font-normal text-muted-foreground'}>
                · {campaign.points} de {maxPoints} pts
              </span>
            </span>
          </div>
          <div className={'h-1.5 overflow-hidden rounded-full bg-muted'}>
            <div
              className={'h-full rounded-full bg-accent'}
              style={{ width: `${Math.round(campaign.pointsPercentage)}%` }}
            />
          </div>
        </div>
      )}
    </article>
  );
};
