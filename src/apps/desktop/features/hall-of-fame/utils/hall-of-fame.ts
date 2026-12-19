import type {
  HallOfFameMatchSummary,
  HallOfFameTeam,
} from '@/features/season/hall-of-fame';

export const KICKER_CLASS =
  'font-mono font-semibold text-[11px] uppercase tracking-[0.12em]';

// Âncoras das 4 seções (barra de atalhos no topo).
export const HALL_OF_FAME_SECTIONS = [
  { id: 'hof-titulos', label: 'Títulos' },
  { id: 'hof-jogadores', label: 'Jogadores' },
  { id: 'hof-partidas', label: 'Partidas e recordes' },
  { id: 'hof-times', label: 'Times e donos' },
] as const;

// Posição com empate: itens com a mesma "assinatura" dividem a colocação
// (a lista já chega ordenada pelo backend).
export const getCompetitionRanks = <Item>(
  items: Item[],
  signature: (item: Item) => string,
) =>
  items.reduce<number[]>((ranks, item, index) => {
    const previous = items[index - 1];
    const isTie = previous && signature(previous) === signature(item);
    ranks.push(isTie ? ranks[index - 1] : index + 1);
    return ranks;
  }, []);

const STREAK_LABELS: Record<number, string> = {
  2: 'Bi',
  3: 'Tri',
  4: 'Tetra',
  5: 'Penta',
};

export const getStreakLabel = (length: number) =>
  STREAK_LABELS[length] ?? `${length}×`;

// "Bicampeão", "Tricampeão"… e "6× campeão" a partir daí.
export const getStreakTitle = (length: number) =>
  STREAK_LABELS[length]
    ? `${STREAK_LABELS[length]}campeão`
    : `${length}× campeão`;

export const getOwnerLabel = (side: HallOfFameTeam) =>
  side.owner?.name ?? 'CPU';

// Placar do ponto de vista de um dos times (campeão, vencedor…), com os
// pênaltis quando houve.
export const formatScoreFor = (
  match: HallOfFameMatchSummary,
  teamId: string,
) => {
  const isHome = match.home.team.id === teamId;
  const goals = isHome
    ? [match.homeGoals, match.awayGoals]
    : [match.awayGoals, match.homeGoals];

  return goals.join('–');
};

export const formatPenaltiesFor = (
  match: HallOfFameMatchSummary,
  teamId: string,
) => {
  if (!match.penalties) return null;

  const isHome = match.home.team.id === teamId;
  const { homeScore, awayScore } = match.penalties;

  return (isHome ? [homeScore, awayScore] : [awayScore, homeScore]).join('–');
};

// Vencedor primeiro (empate: mandante primeiro).
export const getMatchSides = (match: HallOfFameMatchSummary) =>
  match.awayGoals > match.homeGoals
    ? { winner: match.away, loser: match.home }
    : { winner: match.home, loser: match.away };

export const describeMatchStage = (match: HallOfFameMatchSummary) =>
  `${match.tournament.name} · ${match.phaseName}`;
