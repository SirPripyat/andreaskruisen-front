import { useQueries } from '@tanstack/react-query';
import { queryKeys } from '@/lib';
import { getPlayer } from '../api';

// Mesma chave do usePlayer: reaproveita o cache da ficha do jogador.
export const useComparedPlayers = (ids: string[]) =>
  useQueries({
    queries: ids.map((id) => ({
      queryKey: queryKeys.seasonPlayers.detail(id),
      queryFn: () => getPlayer(id),
    })),
  });
