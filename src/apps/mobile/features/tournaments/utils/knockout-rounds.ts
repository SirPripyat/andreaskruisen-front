import type {
  BracketRound,
  MatchListItem,
} from '@/features/season/tournaments';

export const roundMatches = (round: BracketRound): MatchListItem[] =>
  round.slots.flatMap((slot) => (slot.kind === 'match' ? [slot.match] : []));

export const pendingMatchIds = (round: BracketRound): string[] =>
  roundMatches(round)
    .filter((match) => match.homeScore === null && !match.locked)
    .map((match) => match.id);

export const isProjectedRound = (round: BracketRound) =>
  roundMatches(round).length === 0;

// Rodada com jogo pendente; senão a última já gerada pelo back.
export const getDefaultRoundIndex = (rounds: BracketRound[]) => {
  const pendingIndex = rounds.findIndex(
    (round) => pendingMatchIds(round).length > 0,
  );
  if (pendingIndex !== -1) return pendingIndex;

  return rounds.reduce(
    (last, round, index) => (isProjectedRound(round) ? last : index),
    0,
  );
};
