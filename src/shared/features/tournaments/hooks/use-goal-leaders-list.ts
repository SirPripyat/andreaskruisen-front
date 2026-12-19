import { useState } from 'react';
import type { GoalLeader, TeamSummary } from '@/features/season/tournaments';
import { useDebouncedValue } from '@/hooks';

export const ALL_TEAMS = 'all';

const getTeams = (leaders: GoalLeader[]) => {
  const map = new Map<string, TeamSummary>();

  for (const leader of leaders) map.set(leader.team.id, leader.team);

  return [...map.values()].sort((a, b) => a.name.localeCompare(b.name));
};

// Genérico pra preservar campos extras (ex.: HallOfFameLeader) no filtrado.
export const useGoalLeadersList = <Leader extends GoalLeader>(
  leaders: Leader[],
) => {
  const [search, setSearch] = useState('');
  const [teamFilter, setTeamFilter] = useState<string>(ALL_TEAMS);

  const debouncedSearch = useDebouncedValue(search, 400);

  const teams = getTeams(leaders);

  const filteredLeaders = leaders.filter((leader) => {
    const matchesTeam =
      teamFilter === ALL_TEAMS || leader.team.id === teamFilter;

    const query = debouncedSearch.trim().toLowerCase();

    const matchesSearch =
      !query ||
      leader.player.name.toLowerCase().includes(query) ||
      leader.team.name.toLowerCase().includes(query);

    return matchesTeam && matchesSearch;
  });

  const podium = leaders.slice(0, 3);

  return {
    search,
    setSearch,
    teamFilter,
    setTeamFilter,
    teams,
    filteredLeaders,
    podium,
  };
};
