import type { SelectedTeamEntry } from '@/features/season/tournaments';

export const byOverallDesc = (a: SelectedTeamEntry, b: SelectedTeamEntry) =>
  (b.team.averageOverallRating ?? 0) - (a.team.averageOverallRating ?? 0);
