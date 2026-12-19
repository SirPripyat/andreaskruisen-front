import type { Tournament } from '@/features/season/tournaments';
import {
  buildFixtureStops,
  getCurrentFixtureStop,
  useTournamentAllMatches,
} from '@/features/season/tournaments';
// A parada vigente (rodada de grupos/liga ou fase de mata-mata). Usa a
// mesma query do /fixtures completo das abas Jogos e Mata-mata — uma
// entrada só no cache pro header, a lateral e as abas.
export const useCurrentFixtureStop = (tournament: Tournament | undefined) => {
  const { phases } = useTournamentAllMatches(tournament?.id);

  return getCurrentFixtureStop(buildFixtureStops(phases));
};
