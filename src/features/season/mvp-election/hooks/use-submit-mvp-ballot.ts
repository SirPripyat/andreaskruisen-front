import { useMutation, useQueryClient } from '@tanstack/react-query';
import { queryKeys } from '@/lib';
import { submitMvpBallot } from '../api';

export const useSubmitMvpBallot = (tournamentId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (candidateIds: string[]) =>
      submitMvpBallot(tournamentId, candidateIds),
    meta: { errorMessage: 'Não foi possível registrar o voto.' },
    // O último voto encerra a eleição e publica os votos.
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: queryKeys.tournaments.mvp(tournamentId),
      }),
  });
};
