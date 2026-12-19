import {
  type BracketRound,
  type BracketSlot,
  getMatchStatus,
  type MatchListItem,
  type TeamSummary,
  type Tournament,
} from '@/features/season/tournaments';

export type RoundState = 'done' | 'now' | 'projected' | 'waiting';

export type BracketCellData = {
  slot: BracketSlot;
  weight: number;
};

// Par de vagas (2i, 2i+1) que alimenta uma mesma vaga da próxima fase.
export type BracketPairData = {
  key: string;
  top: BracketCellData | null;
  bottom: BracketCellData | null;
};

export const roundMatches = (round: BracketRound): MatchListItem[] =>
  round.slots.flatMap((slot) => (slot.kind === 'match' ? [slot.match] : []));

export const isPlayed = (match: MatchListItem) => match.homeScore !== null;

export const getRoundState = (
  round: BracketRound,
  isCurrent: boolean,
): RoundState => {
  const matches = roundMatches(round);

  if (matches.length === 0)
    return round.slots.some(
      (slot) => slot.kind === 'projected' && (slot.home.team || slot.away.team),
    )
      ? 'projected'
      : 'waiting';
  if (matches.every(isPlayed)) return 'done';
  return isCurrent ? 'now' : 'waiting';
};

export const ROUND_META: Record<
  RoundState,
  { label: (matches: MatchListItem[]) => string; class: string }
> = {
  done: { label: () => 'concluída', class: 'text-success' },
  now: {
    label: (matches) =>
      `${matches.filter(isPlayed).length}/${matches.length} · agora`,
    class: 'text-accent',
  },
  projected: { label: () => 'projetada', class: 'text-muted-foreground' },
  waiting: { label: () => 'a definir', class: 'text-muted-foreground' },
};

// Campeão: o do torneio encerrado, ou o vencedor da final já disputada.
export const getChampion = (
  tournament: Tournament,
  rounds: BracketRound[],
): TeamSummary | null => {
  if (tournament.champion) return tournament.champion;

  const finalRound = rounds[rounds.length - 1];
  const finalSlot = finalRound?.isFinal ? finalRound.slots[0] : undefined;
  if (finalSlot?.kind !== 'match') return null;

  const status = getMatchStatus(finalSlot.match);
  if (status.homeWinner) return finalSlot.match.homeTeam;
  if (status.awayWinner) return finalSlot.match.awayTeam;
  return null;
};

const toCell = (round: BracketRound, index: number): BracketCellData | null => {
  const slot = round.slots[index];
  const weight = round.weights[index] ?? 0;

  return slot && weight > 0 ? { slot, weight } : null;
};

export const getBracketPairs = (round: BracketRound): BracketPairData[] =>
  Array.from({ length: Math.ceil(round.slots.length / 2) }, (_, index) => ({
    key: round.slots[index * 2]?.key ?? String(index),
    top: toCell(round, index * 2),
    bottom: toCell(round, index * 2 + 1),
  })).filter((pair) => pair.top || pair.bottom);
