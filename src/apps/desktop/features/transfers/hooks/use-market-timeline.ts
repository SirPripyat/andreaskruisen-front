import { useState } from 'react';
import { useSeasonSquads } from '@/features/season/squads';
import { groupTransfersByDay, useTransfers } from '@/features/season/transfers';

export const ALL_TEAMS = 'ALL';

// Timeline do mercado com filtro pelos times que têm Squad na temporada —
// o GET /transfers filtra por teamId no servidor (igual ao mobile).
export const useMarketTimeline = () => {
  const [teamId, setTeamId] = useState<string>(ALL_TEAMS);
  const isFiltered = teamId !== ALL_TEAMS;

  const { data: squads } = useSeasonSquads();
  const {
    data: transfers,
    isPending,
    isError,
    error,
  } = useTransfers(isFiltered ? { teamId } : {});

  const teams = (squads ?? [])
    .map((squad) => squad.team)
    .sort((a, b) => a.name.localeCompare(b.name));

  return {
    teamId,
    setTeamId,
    teams,
    selectedTeam: isFiltered
      ? teams.find((team) => team.id === teamId)
      : undefined,
    days: groupTransfersByDay(transfers ?? []),
    isPending,
    isError,
    error,
  };
};
