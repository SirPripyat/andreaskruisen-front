import { useMemo } from 'react';
import { useTournament } from '@/features/season/tournaments';

export type LeagueProgress = {
  currentRound: number;
  totalRounds: number;
  playedMatches: number;
  totalMatches: number;
};

export const useLeagueProgress = (
  tournamentId: string | undefined,
): LeagueProgress | null => {
  const { data: dashboard } = useTournament(tournamentId);

  return useMemo(() => {
    if (dashboard?.format !== 'LEAGUE') return null;
    if (!dashboard.totalMatches || dashboard.totalRounds == null) return null;

    return {
      currentRound: dashboard.currentRound ?? 0,
      totalRounds: dashboard.totalRounds,
      playedMatches: dashboard.playedMatches,
      totalMatches: dashboard.totalMatches,
    };
  }, [dashboard]);
};
