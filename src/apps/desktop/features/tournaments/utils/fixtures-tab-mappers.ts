import type { MatchListItem } from '@/features/season/tournaments';

export const groupMatchesByLabel = (matches: MatchListItem[]) => {
  const groups = new Map<string, MatchListItem[]>();

  for (const match of matches) {
    const label = match.groupLabel ?? '';
    groups.set(label, [...(groups.get(label) ?? []), match]);
  }

  return [...groups.entries()].sort(([a], [b]) => a.localeCompare(b));
};

// Sem grupos (liga, champions, mata-mata): as partidas se dividem em duas
// colunas de cards, como os cards de grupo.
export const splitMatchesInHalves = (matches: MatchListItem[]) => {
  if (matches.length < 2) return [matches];

  const middle = Math.ceil(matches.length / 2);

  return [matches.slice(0, middle), matches.slice(middle)];
};
