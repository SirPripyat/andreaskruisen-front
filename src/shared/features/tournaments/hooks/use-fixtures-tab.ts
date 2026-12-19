import { useState } from 'react';
import { useMe } from '@/features/auth';
import type { Tournament } from '@/features/season/tournaments';
import {
  buildFixtureStops,
  getCurrentFixtureStop,
  getPendingMatchIds,
  isMyMatch,
  useTournamentAllMatches,
} from '@/features/season/tournaments';
import { useSimulateMatchesDialog } from './use-simulate-matches-dialog';
export type MatchFilter = 'all' | 'mine';

// Estado da aba Jogos, compartilhado por mobile e desktop: paradas (rodadas
// de grupos/liga e fases de mata-mata), parada ativa, filtro "Todos / Meus"
// e a simulação dos pendentes.
export const useFixturesTab = (tournament: Tournament) => {
  const { data: me } = useMe();
  const myTeamId = me?.teamId;
  const { phases, isPending } = useTournamentAllMatches(tournament.id);
  const simulate = useSimulateMatchesDialog(tournament.id);
  const [manualStopKey, setManualStopKey] = useState<string | null>(null);
  const [filter, setFilter] = useState<MatchFilter>('all');

  const stops = buildFixtureStops(phases);
  const allMatches = stops.flatMap(({ matches }) => matches);
  const activeStop =
    stops.find((stop) => stop.key === manualStopKey) ??
    getCurrentFixtureStop(stops);
  const visibleMatches =
    activeStop?.matches.filter(
      (match) => filter === 'all' || isMyMatch(match, myTeamId),
    ) ?? [];

  const filterOptions: { value: MatchFilter; label: string }[] = [
    { value: 'all', label: 'Todos' },
    ...(myTeamId ? [{ value: 'mine' as const, label: 'Meus' }] : []),
  ];

  return {
    isPending,
    myTeamId,
    stops,
    allMatches,
    activeStop,
    setActiveStopKey: setManualStopKey,
    filter,
    setFilter,
    filterOptions,
    visibleMatches,
    pendingIds: getPendingMatchIds(visibleMatches),
    simulate,
  };
};
