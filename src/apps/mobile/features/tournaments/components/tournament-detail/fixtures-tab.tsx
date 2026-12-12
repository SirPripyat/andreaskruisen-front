import { DicesIcon } from 'lucide-react';
import { useMemo, useState } from 'react';
import { SectionTitle } from '@/apps/mobile/components';
import { FilterChips } from '@/components';
import { Skeleton } from '@/components/ui';
import { useMe } from '@/features/auth';
import {
  type MatchesByPhase,
  type MatchListItem,
  SimulateMatchesDialog,
  type Tournament,
  useTournamentAllMatches,
} from '@/features/season/tournaments';
import { useSimulateMatchesDialog } from '../../hooks';
import { getShortPhaseName } from '../../utils';
import { DetailMatchCard } from './detail-match-card';

type MatchFilter = 'all' | 'mine';

type RoundGroup = [number | null, MatchListItem[]];

const groupByRound = (matches: MatchListItem[]): RoundGroup[] => {
  const rounds = new Map<number | null, MatchListItem[]>();

  for (const match of matches) {
    const list = rounds.get(match.round) ?? [];
    list.push(match);
    rounds.set(match.round, list);
  }

  return [...rounds.entries()].sort(([a], [b]) => (a ?? 0) - (b ?? 0));
};

const isPlayed = (match: MatchListItem) => match.homeScore !== null;

const countLabel = (matches: MatchListItem[]) =>
  `${matches.filter(isPlayed).length}/${matches.length}`;

// Uma parada da linha de chips: cada rodada de uma fase de grupos/liga ou
// uma fase inteira de mata-mata (R1 · R2 · R3 · Quartas · Semi · Final).
type FixtureStop = {
  key: string;
  chipLabel: string;
  title: string;
  matches: MatchListItem[];
  isGroup: boolean;
  isFinal: boolean;
};

const buildStops = (phases: MatchesByPhase[]): FixtureStop[] =>
  phases.flatMap(({ phase, matches }): FixtureStop[] => {
    if (matches.length === 0) return [];

    if (phase.type === 'GROUP')
      return groupByRound(matches).map(([round, roundMatches]) => ({
        key: `${phase.id}:${round}`,
        chipLabel: round ? `R${round}` : getShortPhaseName(phase.name),
        title: round ? `Rodada ${round}` : phase.name,
        matches: roundMatches,
        isGroup: true,
        isFinal: false,
      }));

    return [
      {
        key: phase.id,
        chipLabel: getShortPhaseName(phase.name),
        title: phase.name,
        matches,
        isGroup: false,
        // Fase de mata-mata com um único jogo é a final.
        isFinal: matches.length === 1,
      },
    ];
  });

type FixturesTabProps = {
  tournament: Tournament;
  onRegisterGoals: (matchId: string) => void;
};

export const FixturesTab = ({
  tournament,
  onRegisterGoals,
}: FixturesTabProps) => {
  const { data: me } = useMe();
  const myTeamId = me?.teamId;
  const { phases: allPhases, isPending } = useTournamentAllMatches(
    tournament.id,
  );
  const simulate = useSimulateMatchesDialog(tournament.id);

  // Bye não é jogo (o time só avança direto) — não tem o que exibir aqui.
  const stops = useMemo(
    () =>
      buildStops(
        allPhases.map(({ phase, matches }) => ({
          phase,
          matches: matches.filter((match) => match.awayTeam !== null),
        })),
      ),
    [allPhases],
  );

  const [manualStopKey, setManualStopKey] = useState<string | null>(null);
  const [filter, setFilter] = useState<MatchFilter>('all');

  if (isPending)
    return (
      <div className={'flex flex-col gap-2.5'}>
        <Skeleton className={'h-8 w-56 rounded-full'} />
        <Skeleton className={'h-28 w-full rounded-2xl'} />
        <Skeleton className={'h-28 w-full rounded-2xl'} />
      </div>
    );

  const allMatches = stops.flatMap(({ matches }) => matches);

  if (allMatches.length === 0)
    return (
      <p className={'text-center text-muted-foreground text-sm'}>
        {'Nenhum jogo gerado ainda.'}
      </p>
    );

  // A vigente é a primeira parada com jogo pendente; senão a última.
  const currentStop =
    stops.find((stop) => !stop.matches.every(isPlayed)) ??
    stops[stops.length - 1];
  const activeStop =
    stops.find((stop) => stop.key === manualStopKey) ?? currentStop;
  const isSingleTable =
    tournament.format === 'LEAGUE' || tournament.format === 'CHAMPIONS';

  const isMine = (match: MatchListItem) =>
    !!myTeamId &&
    (match.homeTeam.id === myTeamId || match.awayTeam?.id === myTeamId);

  const visibleMatches = activeStop.matches.filter(
    (match) => filter === 'all' || isMine(match),
  );

  const pendingIds = visibleMatches
    .filter((match) => !isPlayed(match) && !match.locked)
    .map((match) => match.id);

  const getTag = (match: MatchListItem) => {
    if (!activeStop.isGroup) return getShortPhaseName(activeStop.title);
    if (!isSingleTable && match.groupLabel) return `Grupo ${match.groupLabel}`;
    return undefined;
  };

  return (
    <div className={'flex flex-col gap-6'}>
      <div className={'flex flex-col gap-2.5'}>
        {stops.length > 1 && (
          <FilterChips
            ariaLabel={'Rodada'}
            value={activeStop.key}
            onChange={setManualStopKey}
            options={stops.map((stop) => ({
              value: stop.key,
              label: (
                <>
                  {stop.chipLabel}
                  <span className={'font-mono text-[10.5px] opacity-70'}>
                    {countLabel(stop.matches)}
                  </span>
                </>
              ),
            }))}
            className={'-mx-4 px-4'}
          />
        )}

        <div className={'flex items-center justify-between gap-2'}>
          <FilterChips
            ariaLabel={'Filtrar jogos'}
            value={filter}
            onChange={setFilter}
            options={[
              { value: 'all', label: 'Todos' },
              ...(myTeamId ? [{ value: 'mine' as const, label: 'Meus' }] : []),
            ]}
          />

          {pendingIds.length > 0 && (
            <button
              type={'button'}
              onClick={() => simulate.openDialog(pendingIds)}
              className={
                'inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border border-border-strong px-3 font-semibold text-xs active:bg-muted'
              }
            >
              <DicesIcon className={'size-3.5'} />
              {`Simular (${pendingIds.length})`}
            </button>
          )}
        </div>
      </div>

      {visibleMatches.length === 0 ? (
        <p className={'text-center text-muted-foreground text-sm'}>
          {'Nenhum jogo neste filtro.'}
        </p>
      ) : (
        <section className={'flex flex-col gap-2.5'}>
          <SectionTitle
            title={activeStop.title}
            count={countLabel(activeStop.matches)}
            muted={activeStop.matches.every(isPlayed)}
          />

          {visibleMatches.map((match) => (
            <DetailMatchCard
              key={match.id}
              match={match}
              tag={getTag(match)}
              isKnockout={!activeStop.isGroup}
              isFinal={activeStop.isFinal}
              onRegisterGoals={onRegisterGoals}
            />
          ))}
        </section>
      )}

      <SimulateMatchesDialog
        open={simulate.isOpen}
        onOpenChange={simulate.handleOpenChange}
        matchIds={simulate.dialogIds}
        matches={allMatches}
        isPending={simulate.isPending}
        onConfirm={simulate.confirm}
      />
    </div>
  );
};
