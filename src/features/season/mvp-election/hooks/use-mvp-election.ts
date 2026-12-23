import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '@/lib';
import { getMvpElection } from '../api';

// Só existe depois que o torneio é encerrado (o backend responde 409 antes).
export const useMvpElection = (
  tournamentId: string | undefined,
  enabled = true,
) =>
  useQuery({
    queryKey: queryKeys.tournaments.mvp(tournamentId),
    queryFn: () => getMvpElection(tournamentId as string),
    enabled: !!tournamentId && enabled,
  });
