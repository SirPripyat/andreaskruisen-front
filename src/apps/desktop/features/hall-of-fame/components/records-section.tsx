import { SectionHeading, TeamCrest } from '@/components';
import { Skeleton } from '@/components/ui';
import type {
  HallOfFameChampionEdition,
  HallOfFameMatchSummary,
  HallOfFameRecords,
  HallOfFameTeam,
} from '@/features/season/hall-of-fame';
import { cn, formatDecimal } from '@/lib';
import {
  describeMatchStage,
  formatPenaltiesFor,
  formatScoreFor,
  getMatchSides,
  getOwnerLabel,
  KICKER_CLASS,
} from '../utils';
import {
  EmptyNote,
  ErrorNote,
  getCellClass,
  HallTable,
  InitialsAvatar,
  MineBadge,
} from './hall-primitives';

const CARD_CLASS =
  'flex min-w-0 flex-col gap-4 rounded-2xl border bg-card p-5.5';

const BADGE_CLASS =
  'inline-flex h-6.5 shrink-0 items-center rounded-full px-2.5 font-semibold text-xs';

const ScoreSide = ({
  side,
  dimmed,
}: {
  side: HallOfFameTeam;
  dimmed?: boolean;
}) => (
  <span
    className={cn(
      'flex min-w-0 flex-1 flex-col items-center gap-1.5 text-center',
      dimmed && 'opacity-60',
    )}
  >
    <TeamCrest
      size={'lg'}
      crestUrl={side.team.crestUrl}
      className={'rounded-[10px] bg-muted p-1'}
    />
    <span className={'w-full truncate font-semibold text-[13px]'}>
      {side.team.name}
    </span>
    <span className={'w-full truncate text-muted-foreground text-xs'}>
      {getOwnerLabel(side)}
    </span>
  </span>
);

const compactScore = (match: HallOfFameMatchSummary) => {
  const { winner, loser } = getMatchSides(match);
  return `${winner.team.name} ${formatScoreFor(match, winner.team.id)} ${loser.team.name}`;
};

type MatchRecordCardProps = {
  kicker: string;
  matches: HallOfFameMatchSummary[];
  badge: (match: HallOfFameMatchSummary) => string;
  badgeClass: string;
};

// Recorde em destaque (vencedor à esquerda) + os próximos da lista.
const MatchRecordCard = ({
  kicker,
  matches,
  badge,
  badgeClass,
}: MatchRecordCardProps) => {
  const [top, ...others] = matches;

  return (
    <article className={CARD_CLASS}>
      <div className={'flex items-center justify-between gap-2'}>
        <span className={cn(KICKER_CLASS, 'text-muted-foreground')}>
          {kicker}
        </span>
        {top && (
          <span className={cn(BADGE_CLASS, badgeClass)}>{badge(top)}</span>
        )}
      </div>

      {!top ? (
        <p className={'text-muted-foreground text-sm'}>
          {'Nenhuma partida disputada ainda.'}
        </p>
      ) : (
        <>
          <div className={'flex items-center justify-between gap-2.5'}>
            <ScoreSide side={getMatchSides(top).winner} />
            <span
              className={
                'shrink-0 font-black font-display text-[52px] leading-none tabular-nums'
              }
            >
              {formatScoreFor(top, getMatchSides(top).winner.team.id)}
            </span>
            <ScoreSide side={getMatchSides(top).loser} dimmed={true} />
          </div>
          <span className={'font-mono text-muted-foreground text-xs'}>
            {describeMatchStage(top)}
          </span>

          {others.length > 0 && (
            <ol
              className={
                'flex flex-col gap-1.5 border-t pt-3 text-[13px] text-muted-foreground'
              }
            >
              {others.map((match) => (
                <li
                  key={match.matchId}
                  className={'flex items-center justify-between gap-3'}
                >
                  <span className={'min-w-0 truncate'}>
                    <span className={'text-foreground'}>
                      {compactScore(match)}
                    </span>
                    {` · ${match.tournament.name}`}
                  </span>
                  <span className={'shrink-0 font-mono text-xs'}>
                    {badge(match)}
                  </span>
                </li>
              ))}
            </ol>
          )}
        </>
      )}
    </article>
  );
};

type MatchRecordsProps = {
  records?: HallOfFameRecords;
  isPending: boolean;
  isError: boolean;
  // Liga não tem mata-mata: sem disputa de pênaltis.
  hasKnockout: boolean;
  meId?: string;
};

export const MatchRecords = ({
  records,
  isPending,
  isError,
  hasKnockout,
  meId,
}: MatchRecordsProps) => {
  if (isPending)
    return (
      <div className={'grid grid-cols-3 gap-4'}>
        <Skeleton className={'h-64 rounded-2xl'} />
        <Skeleton className={'h-64 rounded-2xl'} />
        <Skeleton className={'h-64 rounded-2xl'} />
      </div>
    );

  if (isError || !records)
    return <ErrorNote>{'Não foi possível carregar os recordes.'}</ErrorNote>;

  const [king, ...otherKings] = records.penaltyKings;

  return (
    <div
      className={
        'grid grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] items-start gap-4'
      }
    >
      <MatchRecordCard
        kicker={'Maior goleada'}
        matches={records.biggestWins}
        badge={(match) => `+${Math.abs(match.homeGoals - match.awayGoals)}`}
        badgeClass={'bg-accent-surface text-accent'}
      />
      <MatchRecordCard
        kicker={'Jogo com mais gols'}
        matches={records.highestScoringMatches}
        badge={(match) => `${match.homeGoals + match.awayGoals} gols`}
        badgeClass={'bg-warning-surface text-value'}
      />

      {hasKnockout && (
        <article className={CARD_CLASS}>
          <div className={'flex items-center justify-between gap-2'}>
            <span className={cn(KICKER_CLASS, 'text-muted-foreground')}>
              {'Rei dos pênaltis'}
            </span>
            {king && (
              <span
                className={cn(BADGE_CLASS, 'bg-success-surface text-success')}
              >
                {`${formatDecimal((king.shootoutsWon / king.shootoutsPlayed) * 100)}%`}
              </span>
            )}
          </div>

          {!king ? (
            <p className={'text-muted-foreground text-sm'}>
              {'Nenhuma disputa de pênaltis entre donos ainda.'}
            </p>
          ) : (
            <>
              <div className={'flex items-center gap-3.5'}>
                <InitialsAvatar
                  name={king.owner.name}
                  className={'size-14 border-2 border-success text-base'}
                />
                <span className={'flex min-w-0 flex-1 flex-col gap-1'}>
                  <span
                    className={
                      'truncate font-display font-extrabold text-[26px] uppercase leading-none'
                    }
                  >
                    {king.owner.name}
                  </span>
                  {king.owner.id === meId && <MineBadge />}
                </span>
                <span className={'flex flex-col items-end'}>
                  <span
                    className={
                      'font-black font-display text-[44px] leading-[0.85] tabular-nums'
                    }
                  >
                    {king.shootoutsWon}
                    <span className={'text-[26px] text-muted-foreground'}>
                      {`/${king.shootoutsPlayed}`}
                    </span>
                  </span>
                  <span className={cn(KICKER_CLASS, 'text-muted-foreground')}>
                    {'disputas vencidas'}
                  </span>
                </span>
              </div>

              {otherKings.length > 0 && (
                <ol
                  className={
                    'flex flex-col gap-1.5 border-t pt-3 text-[13px] text-muted-foreground'
                  }
                >
                  {otherKings.slice(0, 4).map((row) => (
                    <li
                      key={row.owner.id}
                      className={'flex items-center justify-between gap-3'}
                    >
                      <span
                        className={cn(
                          'truncate',
                          row.owner.id === meId
                            ? 'font-semibold text-accent'
                            : 'text-foreground',
                        )}
                      >
                        {row.owner.id === meId
                          ? `${row.owner.name} (você)`
                          : row.owner.name}
                      </span>
                      <span className={'shrink-0 font-mono text-xs'}>
                        {`${row.shootoutsWon}/${row.shootoutsPlayed}`}
                      </span>
                    </li>
                  ))}
                </ol>
              )}
            </>
          )}
        </article>
      )}
    </div>
  );
};

const FinalTeamCell = ({
  side,
  meId,
  isChampion,
}: {
  side: HallOfFameTeam | null;
  meId?: string;
  isChampion?: boolean;
}) => {
  if (!side) return <span className={'text-muted-foreground'}>{'—'}</span>;

  const isMine = !!meId && side.owner?.id === meId;

  return (
    <span className={'flex items-center gap-2.5'}>
      <TeamCrest
        size={'md'}
        crestUrl={side.team.crestUrl}
        className={cn(
          'rounded-[10px] bg-muted p-1',
          !isChampion && 'opacity-70',
        )}
      />
      <span className={'flex min-w-0 flex-col'}>
        <span className={cn('truncate', isChampion && 'font-semibold')}>
          {side.team.name}
        </span>
        <span
          className={cn(
            'truncate text-xs',
            isMine ? 'font-semibold text-accent' : 'text-muted-foreground',
          )}
        >
          {isMine ? 'Você' : getOwnerLabel(side)}
        </span>
      </span>
    </span>
  );
};

type FinalsTableProps = {
  champions: HallOfFameChampionEdition[];
  meId?: string;
};

export const FinalsTable = ({ champions, meId }: FinalsTableProps) => {
  const finals = champions.filter(
    (edition) => edition.final && edition.champion,
  );

  return (
    <section className={'flex flex-col gap-3.5'}>
      <SectionHeading
        as={'h3'}
        title={'Finais históricas'}
        count={`${finals.length}`}
      />
      {finals.length === 0 ? (
        <EmptyNote>{'Nenhuma final disputada ainda.'}</EmptyNote>
      ) : (
        <HallTable
          columns={[
            { label: 'Edição' },
            { label: 'Campeão' },
            { label: 'Placar', className: 'w-28 text-center' },
            { label: 'Vice' },
            { label: 'Pênaltis', className: 'w-28 text-center' },
          ]}
        >
          {finals.map((edition) => {
            const { final, champion, runnerUp } = edition;
            if (!final || !champion) return null;

            const isMine =
              !!meId &&
              (champion.owner?.id === meId || runnerUp?.owner?.id === meId);
            const cellClass = getCellClass(isMine);
            const penalties = formatPenaltiesFor(final, champion.team.id);

            return (
              <tr key={edition.tournament.id} className={'hover:bg-muted/30'}>
                <th
                  scope={'row'}
                  className={cn(
                    cellClass,
                    'text-left font-mono font-semibold text-[13px]',
                  )}
                >
                  {edition.tournament.name}
                </th>
                <td className={cellClass}>
                  <FinalTeamCell
                    side={champion}
                    meId={meId}
                    isChampion={true}
                  />
                </td>
                <td
                  className={cn(
                    cellClass,
                    'text-center font-display font-extrabold text-2xl tabular-nums',
                  )}
                >
                  {formatScoreFor(final, champion.team.id)}
                </td>
                <td className={cellClass}>
                  <FinalTeamCell side={runnerUp} meId={meId} />
                </td>
                <td className={cn(cellClass, 'text-center')}>
                  {penalties ? (
                    <span
                      className={cn(
                        BADGE_CLASS,
                        'bg-warning-surface text-value',
                      )}
                    >
                      {penalties}
                    </span>
                  ) : (
                    <span className={'text-muted-foreground'}>{'—'}</span>
                  )}
                </td>
              </tr>
            );
          })}
        </HallTable>
      )}
    </section>
  );
};
