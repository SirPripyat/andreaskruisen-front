import type { SelectedTeamEntry } from '@/features/season/tournaments';

export const getUsedOwnerIds = (
  selectedTeams: Map<string, SelectedTeamEntry>,
): Set<string> =>
  new Set(
    Array.from(selectedTeams.values())
      .map((entry) => entry.ownerId)
      .filter((ownerId): ownerId is string => !!ownerId),
  );
