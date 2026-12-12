import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '@/lib';
import { getTournament } from '../api';

export const useTournament = (tournamentId: string | undefined) => {
  return useQuery({
    queryKey: queryKeys.tournaments.detail(tournamentId),
    queryFn: () => getTournament(tournamentId as string),
    enabled: !!tournamentId,
  });
};
