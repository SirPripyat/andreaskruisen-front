import { useMutation, useQueryClient } from '@tanstack/react-query';
import { queryKeys } from '@/lib';
import { submitMvpNomination } from '../api';

export const useSubmitMvpNomination = (tournamentId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (candidateId: string) =>
      submitMvpNomination(tournamentId, candidateId),
    meta: { errorMessage: 'Não foi possível registrar a indicação.' },
    // A última indicação abre a votação: a eleição inteira muda.
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: queryKeys.tournaments.mvp(tournamentId),
      }),
  });
};
