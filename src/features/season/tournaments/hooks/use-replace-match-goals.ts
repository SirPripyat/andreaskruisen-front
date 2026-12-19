import { useMutation, useQueryClient } from '@tanstack/react-query';
import { queryKeys } from '@/lib';
import type { ReplaceMatchGoalsPayload } from '../api';
import { replaceMatchGoals } from '../api';

export const useReplaceMatchGoals = (
  tournamentId: string | undefined,
  matchId: string | undefined,
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: ReplaceMatchGoalsPayload) =>
      replaceMatchGoals(matchId as string, payload),
    meta: { errorMessage: 'Não foi possível registrar o placar.' },
    onSuccess: () => {
      // Invalida tudo que é prefixado por ['tournament', id] (matches,
      // situation, stats...) de uma vez, incluindo a chave pura (de onde
      // vem `currentPhase`/`locked`) — mais simples que listar cada chave.
      queryClient.invalidateQueries({
        queryKey: queryKeys.tournaments.detail(tournamentId),
      });
      // Banner "sua campanha / próximo jogo" e os cards da listagem vêm do
      // GET /tournaments e dependem do resultado.
      queryClient.invalidateQueries({ queryKey: queryKeys.tournaments.all });
      // Resultado de partida/fase gera prêmio em coins no ledger.
      queryClient.invalidateQueries({ queryKey: queryKeys.me.coins });
    },
  });
};
