import { useState } from 'react';
import { MAX_COMPARED_PLAYERS } from '@/features/season/players';
import { usePlayerCompareScreen } from '@/shared/features/players';

export const useDesktopPlayerCompareScreen = () => {
  const screen = usePlayerCompareScreen();
  // Jogador cujo card virou busca para ser trocado.
  const [swappingId, setSwappingId] = useState<string | null>(null);

  const reference = screen.players[0]
    ? { id: screen.players[0].id, name: screen.players[0].name }
    : null;

  const swapPlayer = (nextId: string) => {
    if (swappingId) screen.replacePlayer(swappingId, nextId);
    setSwappingId(null);
  };

  const removePlayer = (id: string) => {
    screen.removePlayer(id);
    if (swappingId === id) setSwappingId(null);
  };

  return {
    ...screen,
    reference,
    swappingId,
    startSwap: setSwappingId,
    cancelSwap: () => setSwappingId(null),
    swapPlayer,
    removePlayer,
    countLabel: `${screen.playerIds.length} de ${MAX_COMPARED_PLAYERS} jogadores`,
  };
};
