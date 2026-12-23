import { useState } from 'react';
import { useParams } from 'react-router';
import {
  getPendingMatchIds,
  getTournamentDetailTabs,
  useTournament,
} from '@/features/season/tournaments';
import { useBreadcrumbItems } from '@/hooks';
import {
  useSimulateMatchesDialog,
  useTournamentDetailTabs,
} from '@/shared/features/tournaments';
import { useHeaderAction } from '@/shared/layout';
import { useCurrentFixtureStop } from './use-current-fixture-stop';

export const useDesktopTournamentDetailScreen = () => {
  const { id } = useParams<{ id: string }>();
  const { data: tournament, isPending, error } = useTournament(id);

  const tabs = tournament
    ? getTournamentDetailTabs(tournament.format, !!tournament.finishedAt)
    : [];
  const defaultTab = tabs[0]?.value ?? 'groups';
  const { tab, setTab } = useTournamentDetailTabs(defaultTab);

  const activeTab = tabs.some((option) => option.value === tab)
    ? tab
    : defaultTab;

  const [registerGoalsMatchId, setRegisterGoalsMatchId] = useState<
    string | null
  >(null);

  const handleRegisterGoalsOpenChange = (open: boolean) =>
    !open && setRegisterGoalsMatchId(null);

  useBreadcrumbItems([
    { label: 'Torneios', href: '/tournaments' },
    { label: tournament?.name ?? '' },
  ]);

  // "Simular" do header age sobre a rodada vigente (grupos/liga) ou a fase
  // de mata-mata vigente — a mesma parada que a aba Jogos abre por padrão.
  const currentStop = useCurrentFixtureStop(tournament);
  const pendingIds = currentStop ? getPendingMatchIds(currentStop.matches) : [];

  const simulate = useSimulateMatchesDialog(id ?? '');

  useHeaderAction({
    label: currentStop?.isGroup
      ? `Simular rodada (${pendingIds.length})`
      : `Simular pendentes (${pendingIds.length})`,
    icon: 'dice',
    onClick: () => simulate.openDialog(pendingIds),
    hidden: !tournament || !!tournament.finishedAt || pendingIds.length === 0,
  });

  return {
    tournament,
    isPending,
    error,
    tabs,
    activeTab,
    setTab,
    registerGoalsMatchId,
    openRegisterGoals: setRegisterGoalsMatchId,
    handleRegisterGoalsOpenChange,
    simulate,
    // O diálogo de simular só recebe ids da parada vigente.
    simulateMatches: currentStop?.matches ?? [],
  };
};
