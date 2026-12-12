import { useMemo, useState } from 'react';
import { useSeasonSquads } from '@/features/season/squads';
import { useTransfers } from '@/shared/features/transfers';
import { groupTransfersByDay } from '../utils';

export const ALL_TEAMS = 'ALL';

export const useMobileMarketTimeline = () => {
  const [teamId, setTeamId] = useState<string>(ALL_TEAMS);

  const hasTeam = teamId !== ALL_TEAMS;
  const { data: squads } = useSeasonSquads();
  const {
    data: transfers,
    isPending,
    isError,
    error,
  } = useTransfers(hasTeam ? { teamId } : {});

  const teams = useMemo(
    () =>
      (squads ?? [])
        .map((squad) => squad.team)
        .sort((a, b) => a.name.localeCompare(b.name)),
    [squads],
  );

  const days = useMemo(() => groupTransfersByDay(transfers ?? []), [transfers]);

  return {
    teamId,
    setTeamId,
    teams,
    selectedTeam: teams.find((team) => team.id === teamId),
    days,
    count: transfers?.length ?? 0,
    isPending,
    isError,
    error,
  };
};
