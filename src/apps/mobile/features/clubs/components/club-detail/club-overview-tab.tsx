import { Link } from 'react-router';
import { SectionTitle, TeamCrest } from '@/apps/mobile/components';
import type { HeadToHeadRecord, SeasonCampaign } from '@/features/admin/teams';
import type { ClubDetails } from '@/features/season/clubs';
import {
  cn,
  formatDecimal,
  formatShortDate,
  getOverallRatingIndicatorClassName,
  getOverallRatingTextClassName,
} from '@/lib';
import {
  CARD_CLASSES,
  formatPoints,
  LABEL_CLASSES,
  RESULT_META,
  sortByPlayedAtDesc,
} from './club-detail-constants';
import { ClubLeaderHero, ClubLeadersList } from './club-leaders';

const EMPTY_CLASSES = 'text-center text-muted-foreground text-sm';

const sumCounts = (leaders: ClubDetails['topScorers']) =>
  leaders.reduce((sum, leader) => sum + leader.count, 0);

const CampaignCard = ({ campaign }: { campaign: SeasonCampaign }) => {
  const goalDifference = campaign.goalsFor - campaign.goalsAgainst;
  const maxPoints = campaign.games * 3;

  const results = [
    {
      key: 'wins',
      label: 'Vitórias',
      value: campaign.wins,
      meta: RESULT_META.V,
    },
    {
      key: 'draws',
      label: 'Empates',
      value: campaign.draws,
      meta: RESULT_META.E,
    },
    {
      key: 'losses',
      label: 'Derrotas',
      value: campaign.losses,
      meta: RESULT_META.D,
    },
  ];

  const kpis = [
    {
      key: 'goalsFor',
      label: 'Gols pró',
      value: campaign.goalsFor,
      sub: `${formatDecimal(campaign.goalsFor / campaign.games)} por jogo`,
    },
    {
      key: 'goalsAgainst',
      label: 'Gols contra',
      value: campaign.goalsAgainst,
      sub: `${formatDecimal(campaign.goalsAgainst / campaign.games)} por jogo`,
    },
    {
      key: 'goalDifference',
      label: 'Saldo',
      value: goalDifference > 0 ? `+${goalDifference}` : goalDifference,
      className: cn(
        goalDifference > 0 && 'text-success',
        goalDifference < 0 && 'text-accent',
      ),
    },
    {
      key: 'pointsPercentage',
      label: 'Aproveitamento',
      value: `${Math.round(campaign.pointsPercentage)}%`,
      sub: `${campaign.points} de ${maxPoints} pts`,
    },
  ];

  return (
    <article className={cn(CARD_CLASSES, 'flex flex-col gap-3.5 p-3.5')}>
      <div
        role={'img'}
        aria-label={`${campaign.wins} vitórias, ${campaign.draws} empates e ${campaign.losses} derrotas`}
        className={'flex h-2.5 gap-0.75'}
      >
        {results.map((result) => (
          <span
            key={result.key}
            style={{ flex: result.value || 0.0001 }}
            className={cn('min-w-1 rounded-sm', result.meta.bar)}
          />
        ))}
      </div>

      <div className={'grid grid-cols-3 gap-2.5'}>
        {results.map((result) => (
          <div key={result.key} className={'flex flex-col gap-1'}>
            <span
              className={cn(
                'font-display font-extrabold text-[30px] leading-none tabular-nums',
                result.meta.text,
              )}
            >
              {result.value}
            </span>
            <span className={'text-muted-foreground text-xs'}>
              {result.label}
            </span>
          </div>
        ))}
      </div>

      <div className={'grid grid-cols-2 gap-x-2.5 gap-y-3.5 border-t pt-3.5'}>
        {kpis.map((kpi) => (
          <div key={kpi.key} className={'flex flex-col gap-1'}>
            <span className={LABEL_CLASSES}>{kpi.label}</span>
            <span
              className={cn(
                'font-display font-extrabold text-2xl leading-none tabular-nums',
                kpi.className,
              )}
            >
              {kpi.value}
            </span>
            {kpi.sub && (
              <span className={'font-mono text-[11px] text-muted-foreground'}>
                {kpi.sub}
              </span>
            )}
          </div>
        ))}
      </div>
    </article>
  );
};

type HeadToHeadCardProps = {
  label: string;
  record: HeadToHeadRecord;
  toneClassName: string;
};

const HeadToHeadCard = ({
  label,
  record,
  toneClassName,
}: HeadToHeadCardProps) => (
  <Link
    to={`/clubs/${record.opponent.id}`}
    className={cn(CARD_CLASSES, 'flex flex-col gap-2.5 p-3.5 active:bg-muted')}
  >
    <span className={cn(LABEL_CLASSES, toneClassName)}>{label}</span>
    <span className={'flex min-w-0 items-center gap-2'}>
      <TeamCrest crestUrl={record.opponent.crestUrl} className={'size-8'} />
      <span className={'truncate font-semibold text-sm'}>
        {record.opponent.name}
      </span>
    </span>
    <span className={cn('font-mono text-[13px] tabular-nums', toneClassName)}>
      {record.wins}V {record.draws}E {record.losses}D
    </span>
  </Link>
);

type ClubOverviewTabProps = {
  club: ClubDetails;
};

export const ClubOverviewTab = ({ club }: ClubOverviewTabProps) => {
  const campaign = club.seasonCampaign;
  const matches = sortByPlayedAtDesc(club.lastMatches);
  const [topScorer, ...otherScorers] = club.topScorers;
  const ratings = [
    { label: 'Geral', value: club.averageOverallRating },
    { label: 'Ataque', value: club.averageAttackRating },
    { label: 'Meio-campo', value: club.averageMidfieldRating },
    { label: 'Defesa', value: club.averageDefenseRating },
  ].flatMap((rating) =>
    rating.value === null
      ? []
      : [{ label: rating.label, value: Math.round(rating.value) }],
  );
  const hasHeadToHead = !!club.biggestVictim || !!club.biggestTormentor;

  return (
    <div className={'flex flex-col gap-6'}>
      <section className={'flex flex-col gap-2.5'}>
        <SectionTitle
          title={'Campanha'}
          count={
            campaign
              ? `${campaign.games} jogos · ${campaign.points} pts`
              : undefined
          }
        />
        {campaign ? (
          <CampaignCard campaign={campaign} />
        ) : (
          <p className={EMPTY_CLASSES}>
            {'Nenhuma partida disputada nesta temporada.'}
          </p>
        )}
      </section>

      <section className={'flex flex-col gap-2.5'}>
        <SectionTitle title={'Últimos jogos'} count={matches.length} />
        {matches.length === 0 ? (
          <p className={EMPTY_CLASSES}>{'Nenhum jogo recente para exibir.'}</p>
        ) : (
          <ol className={CARD_CLASSES}>
            {matches.map((match) => {
              const meta = RESULT_META[match.result];

              return (
                <li key={match.matchId} className={'border-b last:border-b-0'}>
                  <Link
                    to={`/clubs/${match.opponent.id}`}
                    className={
                      'flex items-center gap-2.5 px-3.5 py-2.5 active:bg-muted'
                    }
                  >
                    <span
                      className={cn(
                        'grid size-6.5 shrink-0 place-items-center rounded-lg font-mono font-semibold text-xs',
                        meta.tile,
                      )}
                    >
                      {match.result}
                    </span>
                    <TeamCrest crestUrl={match.opponent.crestUrl} />
                    <span className={'flex min-w-0 flex-1 flex-col'}>
                      <span
                        className={
                          'truncate font-semibold text-sm leading-tight'
                        }
                      >
                        {match.opponent.name}
                      </span>
                      <span
                        className={
                          'font-mono text-[11px] text-muted-foreground'
                        }
                      >
                        {formatShortDate(match.playedAt)}
                      </span>
                    </span>
                    <span
                      className={'flex shrink-0 flex-col items-end gap-0.5'}
                    >
                      <span
                        className={
                          'font-display font-extrabold text-[22px] leading-none tabular-nums'
                        }
                      >
                        {match.goalsFor}–{match.goalsAgainst}
                      </span>
                      <span
                        className={
                          'font-mono text-[10px] text-muted-foreground'
                        }
                      >
                        {meta.points === 0
                          ? '0 pts'
                          : formatPoints(meta.points)}
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
        )}
      </section>

      {ratings.length > 0 && (
        <section className={'flex flex-col gap-2.5'}>
          <SectionTitle title={'Atributos'} count={'média do elenco'} />
          <article className={cn(CARD_CLASSES, 'flex flex-col gap-3.5 p-3.5')}>
            {ratings.map((rating) => (
              <div
                key={rating.label}
                className={
                  'grid grid-cols-[5.75rem_minmax(0,1fr)_2.25rem] items-center gap-3'
                }
              >
                <span className={'text-[13px] text-muted-foreground'}>
                  {rating.label}
                </span>
                <span className={'h-1.5 overflow-hidden rounded-full bg-muted'}>
                  <span
                    className={cn(
                      'block h-full rounded-full',
                      getOverallRatingIndicatorClassName(rating.value),
                    )}
                    style={{ width: `${rating.value}%` }}
                  />
                </span>
                <span
                  className={cn(
                    'text-right font-display font-extrabold text-[22px] leading-none tabular-nums',
                    getOverallRatingTextClassName(rating.value),
                  )}
                >
                  {rating.value}
                </span>
              </div>
            ))}
          </article>
        </section>
      )}

      <section className={'flex flex-col gap-2.5'}>
        <SectionTitle
          title={'Artilharia'}
          count={`${sumCounts(club.topScorers)} gols`}
        />
        {topScorer ? (
          <>
            <ClubLeaderHero
              leader={topScorer}
              kicker={'Artilheiro do time'}
              unit={'gols'}
              tone={'goals'}
            />
            {otherScorers.length > 0 && (
              <ClubLeadersList
                leaders={otherScorers}
                startRank={2}
                max={topScorer.count}
                tone={'goals'}
              />
            )}
          </>
        ) : (
          <p className={EMPTY_CLASSES}>
            {'Nenhum gol marcado nesta temporada.'}
          </p>
        )}
      </section>

      <section className={'flex flex-col gap-2.5'}>
        <SectionTitle
          title={'Assistências'}
          count={`${sumCounts(club.topAssists)} assist.`}
        />
        {club.topAssists.length > 0 ? (
          <ClubLeadersList
            leaders={club.topAssists}
            startRank={1}
            max={club.topAssists[0].count}
            tone={'assists'}
          />
        ) : (
          <p className={EMPTY_CLASSES}>
            {'Nenhuma assistência registrada nesta temporada.'}
          </p>
        )}
      </section>

      <section className={'flex flex-col gap-2.5'}>
        <SectionTitle title={'Confrontos'} count={'na temporada'} />
        {hasHeadToHead ? (
          <div className={'grid grid-cols-2 gap-2.5'}>
            {club.biggestVictim && (
              <HeadToHeadCard
                label={'Maior vítima'}
                record={club.biggestVictim}
                toneClassName={'text-success'}
              />
            )}
            {club.biggestTormentor && (
              <HeadToHeadCard
                label={'Algoz'}
                record={club.biggestTormentor}
                toneClassName={'text-accent'}
              />
            )}
          </div>
        ) : (
          <p className={EMPTY_CLASSES}>
            {'Sem confrontos suficientes nesta temporada.'}
          </p>
        )}
      </section>
    </div>
  );
};
