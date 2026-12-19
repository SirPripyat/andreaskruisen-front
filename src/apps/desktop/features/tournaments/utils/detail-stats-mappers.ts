import type { GoalLeader } from '@/features/season/tournaments';

export const leaderValue = (leader: GoalLeader | null) =>
  leader?.player.name ?? '—';

export const leaderSub = (
  leader: GoalLeader | null,
  unit: string,
  empty: string,
) => (leader ? `${leader.team.name} · ${leader.count} ${unit}` : empty);
