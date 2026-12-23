import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '@/lib';
import { getMatchHeadToHead } from '../api';

export const useMatchHeadToHead = (
  tournamentId: string | undefined,
  matchId: string | undefined,
) =>
  useQuery({
    queryKey: queryKeys.tournaments.matchHeadToHead(tournamentId, matchId),
    queryFn: () => getMatchHeadToHead(matchId as string),
    enabled: !!tournamentId && !!matchId,
  });
