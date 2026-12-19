import type { MatchesByPhase } from '../api';
import type { MatchListItem } from '../types';
import { getShortPhaseName } from './phase-names';

type RoundGroup = [number | null, MatchListItem[]];

export const groupMatchesByRound = (matches: MatchListItem[]): RoundGroup[] => {
  const rounds = new Map<number | null, MatchListItem[]>();

  for (const match of matches) {
    const list = rounds.get(match.round) ?? [];
    list.push(match);
    rounds.set(match.round, list);
  }

  return [...rounds.entries()].sort(([a], [b]) => (a ?? 0) - (b ?? 0));
};

export const isMatchPlayed = (match: MatchListItem) => match.homeScore !== null;

export const getPlayedCountLabel = (matches: MatchListItem[]) =>
  `${matches.filter(isMatchPlayed).length}/${matches.length}`;

// Uma parada da linha de chips da aba Jogos: cada rodada de uma fase de
// grupos/liga ou uma fase inteira de mata-mata (R1 · R2 · R3 · Quartas ·
// Semi · Final).
export type FixtureStop = {
  key: string;
  chipLabel: string;
  title: string;
  matches: MatchListItem[];
  isGroup: boolean;
  isFinal: boolean;
};

// Bye não é jogo (o time só avança direto) — fica fora das paradas.
export const buildFixtureStops = (phases: MatchesByPhase[]): FixtureStop[] =>
  phases.flatMap(({ phase, matches: allMatches }): FixtureStop[] => {
    const matches = allMatches.filter((match) => match.awayTeam !== null);

    if (matches.length === 0) return [];

    if (phase.type === 'GROUP')
      return groupMatchesByRound(matches).map(([round, roundMatches]) => ({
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

// A vigente é a primeira parada com jogo pendente; senão a última.
export const getCurrentFixtureStop = (stops: FixtureStop[]) =>
  stops.find((stop) => !stop.matches.every(isMatchPlayed)) ??
  stops[stops.length - 1];

export const getPendingMatchIds = (matches: MatchListItem[]) =>
  matches
    .filter((match) => !isMatchPlayed(match) && !match.locked)
    .map((match) => match.id);

export const isMyMatch = (
  match: MatchListItem,
  myTeamId: string | null | undefined,
) =>
  !!myTeamId &&
  (match.homeTeam.id === myTeamId || match.awayTeam?.id === myTeamId);
