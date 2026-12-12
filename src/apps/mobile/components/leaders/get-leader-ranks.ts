import type { GoalLeader } from '@/features/season/tournaments';

// Posição com empate: quem tem a mesma contagem divide a colocação.
export const getLeaderRanks = (leaders: GoalLeader[]) => {
  const ranks = new Map<string, number>();

  leaders.forEach((leader, index) => {
    const previous = leaders[index - 1];
    const rank =
      previous && previous.count === leader.count
        ? (ranks.get(previous.player.id) ?? index + 1)
        : index + 1;
    ranks.set(leader.player.id, rank);
  });

  return ranks;
};
