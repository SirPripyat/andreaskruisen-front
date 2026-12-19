import { Link } from 'react-router';
import { PlayerAvatar } from '@/apps/desktop/features/players/components';
import { RecentFormChip, SectionHeading, TeamCrest } from '@/components';
import type { HeadToHeadRecord, SeasonCampaign } from '@/features/admin/teams';
import type { ClubDetails } from '@/features/season/clubs';
import type { GoalLeader } from '@/features/season/tournaments';
import { cn, formatDecimal, formatShortDate, pluralize } from '@/lib';
import {
  EMPTY_CLASS,
  KICKER_CLASS,
  RESULT_META,
  sortByPlayedAtDesc,
  TABLE_CELL_CLASS,
  TABLE_HEAD_CLASS,
} from './club-detail-constants';

const BIG_VALUE_CLASS =
  'font-display font-extrabold text-[32px] tabular-nums leading-none';

const CampaignCard = ({ campaign }: { campaign: SeasonCampaign }) => {
  const percentage = Math.round(campaign.pointsPercentage);
  const goalDifference = campaign.goalsFor - campaign.goalsAgainst;
  const results = [
    {
      key: 'wins',
      label: 'vitórias',
      value: campaign.wins,
      meta: RESULT_META.V,
    },
    {
      key: 'draws',
      label: 'empates',
      value: campaign.draws,
      meta: RESULT_META.E,
    },
    {
      key: 'losses',
      label: 'derrotas',
      value: campaign.losses,
      meta: RESULT_META.D,
    },
  ];
  const kpis = [
    { label: 'Jogos', value: campaign.games },
    { label: 'Gols pró', value: campaign.goalsFor },
    { label: 'Gols contra', value: campaign.goalsAgainst },
    {
      label: 'Saldo',
      value: goalDifference > 0 ? `+${goalDifference}` : goalDifference,
      className: cn(
        goalDifference > 0 && 'text-success',
        goalDifference < 0 && 'text-accent',
      ),
    },
    {
      label: 'Gols / jogo',
      value: formatDecimal(campaign.goalsFor / campaign.games),
    },
    {
      label: 'Sofridos / jogo',
      value: formatDecimal(campaign.goalsAgainst / campaign.games),
    },
  ];

  return (
    <div className={'flex flex-wrap overflow-hidden rounded-2xl border'}>
      <div
        className={
          'flex flex-[1_1_240px] flex-col gap-3.5 border-r px-6 py-5.5'
        }
      >
        <span className={KICKER_CLASS}>{'Aproveitamento'}</span>
        <span className={'flex items-baseline gap-2.5'}>
          <span
            className={
              'font-black font-display text-[88px] text-foreground tabular-nums leading-[0.8]'
            }
          >
            {percentage}%
          </span>
          <span className={'font-mono text-[13px] text-muted-foreground'}>
            {campaign.points} de {campaign.games * 3} pts
          </span>
        </span>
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
        <div
          className={
            'flex flex-wrap gap-x-3.5 gap-y-1.5 text-muted-foreground text-xs'
          }
        >
          {results.map((result) => (
            <span
              key={result.key}
              className={'inline-flex items-center gap-1.5'}
            >
              <span className={cn('size-2 rounded-xs', result.meta.bar)} />
              {result.value} {result.label}
            </span>
          ))}
        </div>
      </div>

      <dl className={'grid flex-[1_1_320px] grid-cols-2'}>
        {kpis.map((kpi) => (
          <div
            key={kpi.label}
            className={
              'flex flex-col-reverse justify-end gap-1.5 border-b px-5 py-4.5 odd:border-r [&:nth-last-child(-n+2)]:border-b-0'
            }
          >
            <dt className={KICKER_CLASS}>{kpi.label}</dt>
            <dd className={cn(BIG_VALUE_CLASS, kpi.className)}>{kpi.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
};

const LastMatchesTable = ({ club }: { club: ClubDetails }) => {
  const matches = sortByPlayedAtDesc(club.lastMatches);

  if (matches.length === 0)
    return <p className={EMPTY_CLASS}>{'Nenhum jogo recente para exibir.'}</p>;

  return (
    <div className={'overflow-x-auto rounded-2xl border'}>
      <table className={'w-full min-w-130 border-separate border-spacing-0'}>
        <thead>
          <tr>
            <th scope={'col'} className={cn(TABLE_HEAD_CLASS, 'w-[16%]')}>
              {'Data'}
            </th>
            <th scope={'col'} className={cn(TABLE_HEAD_CLASS, 'w-[54%]')}>
              {'Adversário'}
            </th>
            <th
              scope={'col'}
              className={cn(TABLE_HEAD_CLASS, 'w-[18%] text-center')}
            >
              {'Placar'}
            </th>
            <th
              scope={'col'}
              className={cn(TABLE_HEAD_CLASS, 'w-[12%] text-right')}
            >
              {'Pts'}
            </th>
          </tr>
        </thead>
        <tbody>
          {matches.map((match) => {
            const meta = RESULT_META[match.result];

            return (
              <tr key={match.matchId} className={'group hover:bg-muted/40'}>
                <td
                  className={cn(
                    TABLE_CELL_CLASS,
                    'font-mono text-muted-foreground text-xs',
                  )}
                >
                  {formatShortDate(match.playedAt)}
                </td>
                <td className={TABLE_CELL_CLASS}>
                  <Link
                    to={`/teams/${match.opponent.id}`}
                    className={
                      'flex min-w-0 items-center gap-2.5 font-semibold text-sm hover:underline'
                    }
                  >
                    <TeamCrest size={'sm'} crestUrl={match.opponent.crestUrl} />
                    <span className={'truncate'}>{match.opponent.name}</span>
                  </Link>
                </td>
                <td className={cn(TABLE_CELL_CLASS, 'text-center')}>
                  <span className={'inline-flex items-center gap-2'}>
                    <span
                      className={
                        'font-display font-extrabold text-xl tabular-nums'
                      }
                    >
                      {match.goalsFor}–{match.goalsAgainst}
                    </span>
                    <RecentFormChip result={match.result} />
                  </span>
                </td>
                <td
                  className={cn(
                    TABLE_CELL_CLASS,
                    'text-right font-mono font-semibold',
                    meta.points === 0 ? 'text-muted-foreground' : meta.text,
                  )}
                >
                  {meta.points === 0 ? '0' : `+${meta.points}`}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

type LeadersListProps = {
  title: string;
  leaders: GoalLeader[];
  barClassName: string;
  empty: string;
};

const LeadersList = ({
  title,
  leaders,
  barClassName,
  empty,
}: LeadersListProps) => {
  const max = leaders[0]?.count ?? 0;

  return (
    <section className={'flex flex-col gap-3.5'}>
      <SectionHeading title={title} />
      {leaders.length === 0 ? (
        <p className={EMPTY_CLASS}>{empty}</p>
      ) : (
        <ol className={'overflow-hidden rounded-2xl border'}>
          {leaders.map((leader, index) => (
            <li key={leader.player.id} className={'border-b last:border-b-0'}>
              <Link
                to={`/players/${leader.player.id}`}
                className={
                  'flex items-center gap-3 px-4 py-2.5 hover:bg-muted/40'
                }
              >
                <span
                  className={cn(
                    'w-4.5 font-mono font-semibold text-xs',
                    index === 0 ? 'text-warning' : 'text-muted-foreground',
                  )}
                >
                  {index + 1}
                </span>
                <PlayerAvatar
                  name={leader.player.name}
                  photoUrl={leader.player.photoUrl}
                />
                <span className={'flex min-w-0 flex-1 flex-col gap-1'}>
                  <span className={'flex min-w-0 items-baseline gap-2'}>
                    <span className={'truncate font-semibold text-sm'}>
                      {leader.player.name}
                    </span>
                    <span
                      className={'font-mono text-[11px] text-muted-foreground'}
                    >
                      {leader.player.position}
                    </span>
                  </span>
                  <span className={'h-1 overflow-hidden rounded-full bg-muted'}>
                    <span
                      className={cn('block h-full rounded-full', barClassName)}
                      style={{
                        width: `${max > 0 ? (leader.count / max) * 100 : 0}%`,
                      }}
                    />
                  </span>
                </span>
                <span
                  className={
                    'w-7 text-right font-display font-extrabold text-[22px] tabular-nums leading-none'
                  }
                >
                  {leader.count}
                </span>
              </Link>
            </li>
          ))}
        </ol>
      )}
    </section>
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
    to={`/teams/${record.opponent.id}`}
    className={
      'flex min-w-0 flex-col gap-3 rounded-2xl border p-4 transition-colors hover:border-border-strong hover:bg-muted/40'
    }
  >
    <span className={cn(KICKER_CLASS, toneClassName)}>{label}</span>
    <span className={'flex min-w-0 items-center gap-2.5'}>
      <TeamCrest size={'md'} crestUrl={record.opponent.crestUrl} />
      <span
        className={
          'truncate font-display font-extrabold text-[22px] uppercase leading-none'
        }
      >
        {record.opponent.name}
      </span>
    </span>
    <span className={'flex gap-1.5 font-mono text-xs'}>
      <span
        className={'rounded-full bg-success-surface px-2 py-0.5 text-success'}
      >
        {record.wins}V
      </span>
      <span
        className={'rounded-full bg-warning-surface px-2 py-0.5 text-warning'}
      >
        {record.draws}E
      </span>
      <span
        className={'rounded-full bg-accent-surface px-2 py-0.5 text-accent'}
      >
        {record.losses}D
      </span>
    </span>
    <span className={'text-muted-foreground text-xs'}>
      {record.games} {pluralize(record.games, 'jogo', 'jogos')}
    </span>
  </Link>
);

type ClubOverviewTabProps = {
  club: ClubDetails;
};

export const ClubOverviewTab = ({ club }: ClubOverviewTabProps) => {
  const campaign = club.seasonCampaign;
  const hasHeadToHead = !!club.biggestVictim || !!club.biggestTormentor;

  return (
    <div className={'flex flex-wrap items-start gap-6'}>
      <div className={'flex min-w-0 flex-[2_1_560px] flex-col gap-6'}>
        <section className={'flex flex-col gap-3.5'}>
          <SectionHeading title={'Campanha'} count={'todas as competições'} />
          {campaign ? (
            <CampaignCard campaign={campaign} />
          ) : (
            <p className={EMPTY_CLASS}>
              {'Nenhuma partida disputada nesta temporada.'}
            </p>
          )}
        </section>

        <section className={'flex flex-col gap-3.5'}>
          <SectionHeading
            title={'Últimos jogos'}
            count={club.lastMatches.length}
          />
          <LastMatchesTable club={club} />
        </section>
      </div>

      <aside className={'flex min-w-0 flex-[1_1_320px] flex-col gap-6'}>
        <LeadersList
          title={'Artilharia'}
          leaders={club.topScorers}
          barClassName={'bg-accent'}
          empty={'Nenhum gol marcado nesta temporada.'}
        />
        <LeadersList
          title={'Assistências'}
          leaders={club.topAssists}
          barClassName={'bg-info'}
          empty={'Nenhuma assistência registrada nesta temporada.'}
        />

        <section className={'flex flex-col gap-3.5'}>
          <SectionHeading title={'Confrontos'} count={'na temporada'} />
          {hasHeadToHead ? (
            <div className={'grid grid-cols-2 gap-3'}>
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
            <p className={EMPTY_CLASS}>
              {'Sem confrontos suficientes nesta temporada.'}
            </p>
          )}
        </section>
      </aside>
    </div>
  );
};
