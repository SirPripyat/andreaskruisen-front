import { SearchIcon } from 'lucide-react';
import { useState } from 'react';
import { SectionHeading, TeamCrest } from '@/components';
import {
  Button,
  Input,
  SelectOptions,
  Skeleton,
  toSelectOptions,
} from '@/components/ui';
import type { HallOfFamePlayers } from '@/features/season/hall-of-fame';
import {
  type GoalLeader,
  getLeaderRanks,
  type HallOfFame,
} from '@/features/season/tournaments';
import { cn, formatDecimal } from '@/lib';
import { ALL_TEAMS, useGoalLeadersList } from '@/shared/features/tournaments';
import {
  describeMatchStage,
  formatScoreFor,
  getCompetitionRanks,
  getMatchSides,
  KICKER_CLASS,
} from '../utils';
import {
  EmptyNote,
  ErrorNote,
  getCellClass,
  getRankClass,
  HallTable,
  type HallTableColumn,
  MineBadge,
  PlayerAvatar,
} from './hall-primitives';
import { MvpWinnersSection } from './mvp-winners-section';

type RankingMetric = 'scorers' | 'assists' | 'contributions';

// Linha única do ranking: GoalLeader (count = valor da métrica) com os
// campos extras de cada fonte.
type RankingRow = GoalLeader & { goals?: number; assists?: number };

const METRICS: {
  value: RankingMetric;
  label: string;
  title: string;
  unit: string;
  tone: string;
  ring: string;
  bar: string;
}[] = [
  {
    value: 'scorers',
    label: 'Gols',
    title: 'Artilharia',
    unit: 'Gols',
    tone: 'text-value',
    ring: 'border-value',
    bar: 'bg-value',
  },
  {
    value: 'assists',
    label: 'Assistências',
    title: 'Assistências',
    unit: 'Assist.',
    tone: 'text-info',
    ring: 'border-info',
    bar: 'bg-info',
  },
  {
    value: 'contributions',
    label: 'G + A',
    title: 'Participações em gol',
    unit: 'G + A',
    tone: 'text-success',
    ring: 'border-success',
    bar: 'bg-success',
  },
];

// Campos dos filtros: mesmo cinza elevado da aba de líderes do torneio.
const FIELD_CLASS =
  'h-10 rounded-[10px] border-border-strong bg-muted hover:border-muted-foreground';

const LIST_LIMIT = 10;

const getRows = (
  metric: RankingMetric,
  hallOfFame?: HallOfFame,
  players?: HallOfFamePlayers,
): RankingRow[] => {
  if (metric === 'scorers') return hallOfFame?.topScorers ?? [];
  if (metric === 'assists') return hallOfFame?.topAssists ?? [];

  return (players?.goalContributions ?? []).map((row) => ({
    player: row.player,
    team: row.team,
    count: row.total,
    goals: row.goals,
    assists: row.assists,
  }));
};

const getColumns = (metric: RankingMetric, unit: string): HallTableColumn[] => [
  { label: '#', className: 'w-14 text-center' },
  { label: 'Jogador' },
  { label: 'Time' },
  ...(metric === 'contributions'
    ? [
        { label: 'Gols', className: 'w-20 text-right' },
        { label: 'Assist.', className: 'w-20 text-right' },
      ]
    : [
        { label: 'Jogos', className: 'w-20 text-right' },
        { label: 'Média/j', className: 'w-20 text-right' },
        { label: 'Títulos', className: 'w-20 text-right' },
      ]),
  { label: unit, className: 'w-32 text-right' },
];

type PlayerRankingProps = {
  hallOfFame?: HallOfFame;
  players?: HallOfFamePlayers;
  isPending: boolean;
  myTeamId?: string | null;
};

export const PlayerRanking = ({
  hallOfFame,
  players,
  isPending,
  myTeamId,
}: PlayerRankingProps) => {
  const [metric, setMetric] = useState<RankingMetric>('scorers');
  const config = METRICS.find((item) => item.value === metric) ?? METRICS[0];
  const rows = getRows(metric, hallOfFame, players);
  const {
    search,
    setSearch,
    teamFilter,
    setTeamFilter,
    teams,
    filteredLeaders,
  } = useGoalLeadersList(rows);

  const ranks = getLeaderRanks(rows);
  const maxCount = rows[0]?.count ?? 0;
  const isFiltering = !!search.trim() || teamFilter !== ALL_TEAMS;
  const visibleRows = isFiltering
    ? filteredLeaders
    : filteredLeaders.slice(0, LIST_LIMIT);

  // Os times mudam de uma métrica pra outra: o filtro de time não
  // sobrevive à troca.
  const changeMetric = (value: RankingMetric) => {
    setMetric(value);
    setTeamFilter(ALL_TEAMS);
  };

  return (
    <section className={'flex flex-col gap-3.5'}>
      <SectionHeading
        as={'h3'}
        title={config.title}
        count={
          isFiltering
            ? `${filteredLeaders.length} de ${rows.length}`
            : `top ${Math.min(LIST_LIMIT, rows.length)}`
        }
      />

      <div className={'flex flex-wrap items-center gap-3'}>
        <fieldset
          aria-label={'Métrica do ranking'}
          className={
            'm-0 grid w-110 max-w-full grid-cols-3 gap-1 rounded-full border bg-card p-1'
          }
        >
          {METRICS.map((item) => {
            const isActive = item.value === metric;

            return (
              <Button
                variant={'unstyled'}
                key={item.value}
                type={'button'}
                aria-pressed={isActive}
                onClick={() => changeMetric(item.value)}
                className={cn(
                  'h-9 rounded-full font-semibold text-sm transition-colors',
                  isActive
                    ? 'bg-border text-foreground'
                    : 'text-muted-foreground hover:bg-muted',
                )}
              >
                {item.label}
              </Button>
            );
          })}
        </fieldset>

        <div className={'ml-auto flex flex-wrap items-center gap-3'}>
          <div className={'relative w-72'}>
            <SearchIcon
              className={
                'pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground'
              }
            />
            <Input
              type={'search'}
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={'Buscar jogador ou time'}
              aria-label={'Buscar jogador ou time'}
              className={cn(FIELD_CLASS, 'pl-9')}
            />
          </div>
          <SelectOptions
            value={teamFilter}
            onValueChange={setTeamFilter}
            options={toSelectOptions(
              { value: ALL_TEAMS, label: 'Todos os times' },
              teams,
              (team) => ({ value: team.id, label: team.name }),
            )}
            triggerClassName={cn(FIELD_CLASS, 'w-52 shrink-0')}
          />
        </div>
      </div>

      {isPending ? (
        <Skeleton className={'h-96 w-full rounded-2xl'} />
      ) : rows.length === 0 ? (
        <EmptyNote>{'Nenhum lance registrado ainda neste formato.'}</EmptyNote>
      ) : visibleRows.length === 0 ? (
        <EmptyNote>{'Nenhum jogador encontrado para esse filtro.'}</EmptyNote>
      ) : (
        <HallTable columns={getColumns(metric, config.unit)}>
          {visibleRows.map((row) => {
            const rank = ranks.get(row.player.id) ?? 0;
            const isMine = row.team.id === myTeamId;
            const cellClass = getCellClass(isMine);
            const numberClass = cn(cellClass, 'text-right tabular-nums');

            return (
              <tr key={row.player.id} className={'hover:bg-muted/30'}>
                <td className={cn(cellClass, getRankClass(rank, config.tone))}>
                  {rank}
                </td>
                <th
                  scope={'row'}
                  className={cn(cellClass, 'text-left font-semibold')}
                >
                  <span className={'flex items-center gap-2.5'}>
                    <PlayerAvatar
                      player={row.player}
                      className={cn(rank === 1 && ['border-2', config.ring])}
                    />
                    <span className={'truncate'}>{row.player.name}</span>
                    {isMine && <MineBadge label={'Seu time'} />}
                  </span>
                </th>
                <td className={cn(cellClass, 'text-muted-foreground')}>
                  <span className={'inline-flex min-w-0 items-center gap-2'}>
                    <TeamCrest
                      size={'sm'}
                      crestUrl={row.team.crestUrl}
                      className={'p-1'}
                    />
                    <span className={'truncate'}>{row.team.name}</span>
                  </span>
                </td>
                {metric === 'contributions' ? (
                  <>
                    <td className={numberClass}>{row.goals}</td>
                    <td className={numberClass}>{row.assists}</td>
                  </>
                ) : (
                  <>
                    <td className={numberClass}>{row.matchesPlayed}</td>
                    <td className={cn(numberClass, 'text-muted-foreground')}>
                      {formatDecimal(row.average ?? 0)}
                    </td>
                    <td
                      className={cn(
                        numberClass,
                        row.titles
                          ? 'font-semibold text-value'
                          : 'text-muted-foreground',
                      )}
                    >
                      {row.titles || '—'}
                    </td>
                  </>
                )}
                <td className={cellClass}>
                  <span
                    className={'ml-auto flex w-22 flex-col items-end gap-1.5'}
                  >
                    <span
                      className={
                        'font-display font-extrabold text-2xl leading-none tabular-nums'
                      }
                    >
                      {row.count}
                    </span>
                    <span
                      className={
                        'h-0.75 w-full overflow-hidden rounded-full bg-muted'
                      }
                    >
                      <span
                        className={cn(
                          'block h-full rounded-full',
                          rank === 1 ? config.bar : 'bg-border-strong',
                        )}
                        style={{
                          width: `${maxCount ? (row.count / maxCount) * 100 : 0}%`,
                        }}
                      />
                    </span>
                  </span>
                </td>
              </tr>
            );
          })}
        </HallTable>
      )}
    </section>
  );
};

const HAT_TRICKS_LIMIT = 5;

type PlayerHighlightsProps = {
  players?: HallOfFamePlayers;
  isPending: boolean;
  isError: boolean;
  // Liga não tem mata-mata nem final: sem gols decisivos.
  hasKnockout: boolean;
  myTeamId?: string | null;
};

// Hat-tricks, chuteira de ouro e craque por edição, e gols decisivos.
export const PlayerHighlights = ({
  players,
  isPending,
  isError,
  hasKnockout,
  myTeamId,
}: PlayerHighlightsProps) => {
  if (isPending)
    return (
      <div className={'grid grid-cols-2 gap-4'}>
        <Skeleton className={'h-72 rounded-2xl'} />
        <Skeleton className={'h-72 rounded-2xl'} />
      </div>
    );

  if (isError || !players)
    return (
      <ErrorNote>
        {'Não foi possível carregar os destaques dos jogadores.'}
      </ErrorNote>
    );

  const decisiveRanks = getCompetitionRanks(
    players.decisiveGoals,
    (row) => `${row.knockoutGoals}|${row.finalGoals}`,
  );
  const decisiveGoals = players.decisiveGoals.slice(0, LIST_LIMIT);

  return (
    <>
      <section className={'flex flex-col gap-4 rounded-2xl border bg-card p-6'}>
        <div className={'flex items-center justify-between gap-3'}>
          <span className={cn(KICKER_CLASS, 'text-muted-foreground')}>
            {'Hat-tricks · 3+ gols numa partida'}
          </span>
          <span
            className={
              'inline-flex h-6.5 items-center rounded-full bg-muted px-2.5 font-semibold text-muted-foreground text-xs'
            }
          >
            {`${players.hatTricks.length} no total`}
          </span>
        </div>

        {players.hatTricks.length === 0 ? (
          <p className={'text-muted-foreground text-sm'}>
            {'Ninguém fez 3 gols numa partida ainda.'}
          </p>
        ) : (
          <ul
            className={
              'grid grid-cols-[repeat(auto-fill,minmax(min(100%,420px),1fr))] gap-x-8 gap-y-3'
            }
          >
            {players.hatTricks.slice(0, HAT_TRICKS_LIMIT).map((hatTrick) => {
              const { winner, loser } = getMatchSides(hatTrick.match);
              const isMine = hatTrick.team.id === myTeamId;

              return (
                <li
                  key={`${hatTrick.match.matchId}-${hatTrick.player.id}`}
                  className={cn(
                    'flex items-center gap-3 rounded-xl px-2 py-1.5',
                    isMine && 'bg-accent-surface/60',
                  )}
                >
                  <PlayerAvatar player={hatTrick.player} />
                  <span className={'flex min-w-0 flex-1 flex-col'}>
                    <span className={'flex items-center gap-1.5'}>
                      <span className={'truncate font-semibold text-sm'}>
                        {hatTrick.player.name}
                      </span>
                      {isMine && <MineBadge label={'Seu time'} />}
                    </span>
                    <span
                      className={
                        'truncate font-mono text-[11px] text-muted-foreground'
                      }
                    >
                      {`${winner.team.name} ${formatScoreFor(hatTrick.match, winner.team.id)} ${loser.team.name} · ${describeMatchStage(hatTrick.match)}`}
                    </span>
                  </span>
                  <span
                    className={
                      'font-black font-display text-3xl text-value leading-none'
                    }
                  >
                    {hatTrick.goals}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <div
        className={
          'grid grid-cols-[repeat(auto-fit,minmax(min(100%,520px),1fr))] items-start gap-4'
        }
      >
        <section className={'flex min-w-0 flex-col gap-3.5'}>
          <SectionHeading
            as={'h3'}
            title={'Chuteira de ouro'}
            count={'artilheiro de cada edição'}
          />
          {players.goldenBoots.length === 0 ? (
            <EmptyNote>{'Nenhuma edição encerrada ainda.'}</EmptyNote>
          ) : (
            <HallTable
              columns={[
                { label: 'Edição' },
                { label: 'Artilheiro' },
                { label: 'Gols', className: 'w-20 text-right' },
              ]}
            >
              {[...players.goldenBoots].reverse().map((boot) => {
                const isMine = boot.leaders.some(
                  (leader) => leader.team.id === myTeamId,
                );
                const cellClass = getCellClass(isMine);

                return (
                  <tr key={boot.tournament.id} className={'hover:bg-muted/30'}>
                    <th
                      scope={'row'}
                      className={cn(
                        cellClass,
                        'text-left font-mono font-semibold text-[13px]',
                      )}
                    >
                      {boot.tournament.name}
                    </th>
                    <td className={cellClass}>
                      {boot.leaders.length === 0 ? (
                        <span className={'text-muted-foreground'}>
                          {'Sem gols'}
                        </span>
                      ) : (
                        <span className={'flex flex-col gap-2'}>
                          {boot.leaders.map((leader) => (
                            <span
                              key={leader.player.id}
                              className={'flex items-center gap-2.5'}
                            >
                              <PlayerAvatar player={leader.player} />
                              <span className={'flex min-w-0 flex-col'}>
                                <span className={'truncate font-semibold'}>
                                  {leader.player.name}
                                </span>
                                <span
                                  className={
                                    'truncate text-muted-foreground text-xs'
                                  }
                                >
                                  {leader.team.name}
                                </span>
                              </span>
                            </span>
                          ))}
                        </span>
                      )}
                    </td>
                    <td
                      className={cn(
                        cellClass,
                        'text-right font-display font-extrabold text-[22px] text-value tabular-nums',
                      )}
                    >
                      {boot.leaders[0]?.goals ?? '—'}
                    </td>
                  </tr>
                );
              })}
            </HallTable>
          )}
        </section>

        {/* O cache persistido pode trazer uma resposta de antes do campo
            existir; o refetch em seguida completa. */}
        <MvpWinnersSection mvps={players.mvps ?? []} myTeamId={myTeamId} />

        {hasKnockout && (
          <section className={'flex min-w-0 flex-col gap-3.5'}>
            <SectionHeading
              as={'h3'}
              title={'Gols decisivos'}
              count={'mata-mata e finais'}
            />
            {decisiveGoals.length === 0 ? (
              <EmptyNote>{'Nenhum gol em mata-mata ainda.'}</EmptyNote>
            ) : (
              <HallTable
                columns={[
                  { label: '#', className: 'w-14 text-center' },
                  { label: 'Jogador' },
                  { label: 'Mata-mata', className: 'w-28 text-right' },
                  { label: 'Em finais', className: 'w-28 text-right' },
                ]}
              >
                {decisiveGoals.map((row, index) => {
                  const rank = decisiveRanks[index];
                  const isMine = row.team.id === myTeamId;
                  const cellClass = getCellClass(isMine);

                  return (
                    <tr key={row.player.id} className={'hover:bg-muted/30'}>
                      <td className={cn(cellClass, getRankClass(rank))}>
                        {rank}
                      </td>
                      <th
                        scope={'row'}
                        className={cn(cellClass, 'text-left font-semibold')}
                      >
                        <span className={'flex items-center gap-2.5'}>
                          <PlayerAvatar player={row.player} />
                          <span className={'flex min-w-0 flex-col'}>
                            <span className={'truncate'}>
                              {row.player.name}
                            </span>
                            <span
                              className={
                                'truncate font-normal text-muted-foreground text-xs'
                              }
                            >
                              {row.team.name}
                            </span>
                          </span>
                        </span>
                      </th>
                      <td
                        className={cn(
                          cellClass,
                          'text-right font-display font-extrabold text-[22px] tabular-nums',
                        )}
                      >
                        {row.knockoutGoals}
                      </td>
                      <td className={cn(cellClass, 'text-right')}>
                        <span
                          className={cn(
                            'inline-flex h-6.5 items-center rounded-full px-2.5 font-semibold text-xs',
                            row.finalGoals > 0
                              ? 'bg-warning-surface text-value'
                              : 'bg-muted text-muted-foreground',
                          )}
                        >
                          {row.finalGoals}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </HallTable>
            )}
          </section>
        )}
      </div>
    </>
  );
};
