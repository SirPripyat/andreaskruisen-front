import { ChevronRightIcon, UserIcon } from 'lucide-react';
import { Link } from 'react-router';
import { RecentFormChip, TeamCrest } from '@/components';
import type { ClubDetails } from '@/features/season/clubs';
import {
  cn,
  formatShortDate,
  getOverallRatingClassName,
  getOverallRatingIndicatorClassName,
  pluralize,
} from '@/lib';
import {
  formatPointsGained,
  KICKER_CLASS,
  PILL_CLASS,
  RESULT_META,
  sortByPlayedAtDesc,
} from './club-detail-constants';

const FORM_LENGTH = 5;

const RATING_BARS: {
  label: string;
  key: 'averageAttackRating' | 'averageMidfieldRating' | 'averageDefenseRating';
}[] = [
  { label: 'Ataque', key: 'averageAttackRating' },
  { label: 'Meio', key: 'averageMidfieldRating' },
  { label: 'Defesa', key: 'averageDefenseRating' },
];

type LastMatchSideProps = {
  name: string;
  crestUrl: string;
  score: number;
  muted?: boolean;
};

const LastMatchSide = ({
  name,
  crestUrl,
  score,
  muted,
}: LastMatchSideProps) => (
  <div className={cn('flex items-center gap-3', muted && 'opacity-85')}>
    <TeamCrest size={'lg'} crestUrl={crestUrl} />
    <span
      className={
        'min-w-0 flex-1 truncate font-display font-extrabold text-2xl uppercase leading-none'
      }
    >
      {name}
    </span>
    <span
      className={
        'font-black font-display text-[40px] tabular-nums leading-[0.9]'
      }
    >
      {score}
    </span>
  </div>
);

const LastMatchPanel = ({ club }: { club: ClubDetails }) => {
  const match = sortByPlayedAtDesc(club.lastMatches)[0];

  if (!match)
    return (
      <div
        className={
          'flex min-w-0 flex-[1_1_320px] flex-col justify-center gap-2 rounded-r-2xl border border-l-0 border-dashed border-border-strong p-7'
        }
      >
        <span className={KICKER_CLASS}>{'Último jogo'}</span>
        <span className={'text-muted-foreground text-sm'}>
          {'Nenhuma partida disputada nesta temporada.'}
        </span>
      </div>
    );

  const meta = RESULT_META[match.result];

  return (
    <div
      className={
        'flex min-w-0 flex-[1_1_320px] flex-col gap-4.5 rounded-r-2xl bg-accent p-7 text-white'
      }
    >
      <span
        className={
          'font-mono font-semibold text-[11px] uppercase tracking-[0.12em]'
        }
      >
        {'Último jogo · '}
        {formatShortDate(match.playedAt)}
      </span>

      <div className={'flex flex-1 flex-col justify-center gap-3'}>
        <LastMatchSide
          name={club.name}
          crestUrl={club.crestUrl}
          score={match.goalsFor}
        />
        <LastMatchSide
          name={match.opponent.name}
          crestUrl={match.opponent.crestUrl}
          score={match.goalsAgainst}
          muted={true}
        />
      </div>

      <div
        className={
          'flex items-center justify-between gap-3 border-white/30 border-t pt-3.5'
        }
      >
        <span className={cn(PILL_CLASS, 'bg-background text-foreground')}>
          {meta.word} · {formatPointsGained(meta.points)}
        </span>
        <Link
          to={`/teams/${match.opponent.id}`}
          className={
            'inline-flex h-11 items-center gap-1 font-semibold text-[13px] hover:underline'
          }
        >
          {'Ver adversário'}
          <ChevronRightIcon className={'size-3.5'} />
        </Link>
      </div>
    </div>
  );
};

type ClubHeroProps = {
  club: ClubDetails;
  managerName: string | null;
  isMine: boolean;
};

// Identidade do time à esquerda (escudo, nome, treinador, OVR, setores,
// forma e aproveitamento) e o último jogo no painel de destaque à direita.
export const ClubHero = ({ club, managerName, isMine }: ClubHeroProps) => {
  const overall =
    club.averageOverallRating === null
      ? null
      : Math.round(club.averageOverallRating);
  const form = sortByPlayedAtDesc(club.lastMatches)
    .slice(0, FORM_LENGTH)
    .reverse();
  const campaign = club.seasonCampaign;
  const percentage = campaign ? Math.round(campaign.pointsPercentage) : 0;
  const bars = RATING_BARS.flatMap(({ label, key }) => {
    const value = club[key];
    return value === null ? [] : [{ label, value: Math.round(value) }];
  });

  return (
    <section
      aria-label={'Resumo do time'}
      className={'flex flex-wrap overflow-hidden rounded-2xl'}
    >
      <div
        className={
          'flex min-w-0 flex-[2_1_560px] flex-col gap-6 rounded-l-2xl border px-8 py-7'
        }
      >
        <div className={'flex items-center gap-5'}>
          <span
            className={
              'grid size-22 shrink-0 place-items-center rounded-[20px] bg-muted'
            }
          >
            <TeamCrest size={'xl'} crestUrl={club.crestUrl} />
          </span>

          <div className={'flex min-w-0 flex-1 flex-col gap-2'}>
            <span className={KICKER_CLASS}>
              {club.league.name} · {club.formation ?? 'Sem formação'}
            </span>
            <h1
              className={
                'truncate font-black font-display text-[60px] uppercase leading-[0.88]'
              }
            >
              {club.name}
            </h1>
            <div className={'flex flex-wrap items-center gap-2'}>
              {managerName ? (
                <span
                  className={cn(PILL_CLASS, 'bg-success-surface text-success')}
                >
                  <UserIcon className={'size-3.5'} />
                  {managerName}
                </span>
              ) : (
                <span
                  className={cn(
                    PILL_CLASS,
                    'border border-border-strong border-dashed text-muted-foreground',
                  )}
                >
                  {'Sem treinador'}
                </span>
              )}
              {isMine && (
                <span
                  className={cn(PILL_CLASS, 'bg-accent-surface text-accent')}
                >
                  {'Seu time'}
                </span>
              )}
              {campaign && (
                <span className={'font-mono text-muted-foreground text-xs'}>
                  {campaign.games} {pluralize(campaign.games, 'jogo', 'jogos')}{' '}
                  na temporada
                </span>
              )}
            </div>
          </div>

          {overall !== null && (
            <span
              className={cn(
                'flex size-19 shrink-0 flex-col items-center justify-center gap-0.5 self-start rounded-2xl',
                getOverallRatingClassName(overall),
              )}
            >
              <span
                className={
                  'font-display font-extrabold text-[38px] tabular-nums leading-none'
                }
              >
                {overall}
              </span>
              <span
                className={
                  'font-mono font-semibold text-[10px] tracking-[0.08em]'
                }
              >
                {'OVR'}
              </span>
            </span>
          )}
        </div>

        {(bars.length > 0 || form.length > 0) && (
          <div className={'flex flex-wrap items-end gap-x-10 gap-y-5'}>
            {bars.length > 0 && (
              <div className={'grid flex-[1_1_260px] grid-cols-3 gap-4'}>
                {bars.map((bar) => (
                  <div key={bar.label} className={'flex flex-col gap-2'}>
                    <span className={'flex items-baseline justify-between'}>
                      <span className={KICKER_CLASS}>{bar.label}</span>
                      <span
                        className={
                          'font-display font-extrabold text-[22px] tabular-nums leading-none'
                        }
                      >
                        {bar.value}
                      </span>
                    </span>
                    <span
                      className={'h-1.5 overflow-hidden rounded-full bg-muted'}
                    >
                      <span
                        className={cn(
                          'block h-full rounded-full',
                          getOverallRatingIndicatorClassName(bar.value),
                        )}
                        style={{ width: `${bar.value}%` }}
                      />
                    </span>
                  </div>
                ))}
              </div>
            )}

            {form.length > 0 && (
              <div className={'flex flex-col gap-2'}>
                <span className={KICKER_CLASS}>
                  {'Forma · últimos '}
                  {form.length}
                </span>
                <span className={'flex gap-1.5'}>
                  {form.map((match) => (
                    <RecentFormChip
                      key={match.matchId}
                      result={match.result}
                      match={{
                        opponentName: match.opponent.name,
                        goalsFor: match.goalsFor,
                        goalsAgainst: match.goalsAgainst,
                      }}
                    />
                  ))}
                </span>
              </div>
            )}
          </div>
        )}

        {campaign && (
          <div className={'mt-auto flex flex-col gap-2 border-t pt-4'}>
            <div className={'flex items-baseline justify-between gap-3'}>
              <span className={KICKER_CLASS}>
                {'Aproveitamento na temporada'}
              </span>
              <span className={'font-mono font-semibold text-[13px]'}>
                {percentage}%{' '}
                <span className={'font-normal text-muted-foreground'}>
                  · {campaign.points} de {campaign.games * 3} pts
                </span>
              </span>
            </div>
            <span className={'h-1.5 overflow-hidden rounded-full bg-muted'}>
              <span
                className={'block h-full rounded-full bg-foreground'}
                style={{ width: `${percentage}%` }}
              />
            </span>
          </div>
        )}
      </div>

      <LastMatchPanel club={club} />
    </section>
  );
};
