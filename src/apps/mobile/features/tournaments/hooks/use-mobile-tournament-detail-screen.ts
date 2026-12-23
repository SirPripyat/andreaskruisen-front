import { useState } from 'react';
import { useParams } from 'react-router';
import {
  getTournamentDetailTabs,
  useTournament,
} from '@/features/season/tournaments';
import { useBreadcrumbItems } from '@/hooks';
import { useTournamentDetailTabs } from '@/shared/features/tournaments';

export const useMobileTournamentDetailScreen = () => {
  const { id } = useParams<{ id: string }>();
  const { data: tournament, isPending, isError, error } = useTournament(id);

  const tabs = tournament
    ? getTournamentDetailTabs(tournament.format, !!tournament.finishedAt)
    : [];
  const defaultTab = tabs[0]?.value ?? 'groups';
  const { tab, setTab } = useTournamentDetailTabs(defaultTab);
  // Um ?tab= que não existe nesse formato (ex.: mata-mata numa liga) cai
  // na aba padrão.
  const activeTab = tabs.some((option) => option.value === tab)
    ? tab
    : defaultTab;

  const [registerGoalsMatchId, setRegisterGoalsMatchId] = useState<
    string | null
  >(null);

  const handleRegisterGoalsOpenChange = (open: boolean) => {
    if (!open) setRegisterGoalsMatchId(null);
  };

  useBreadcrumbItems([
    { label: 'Torneios', href: '/tournaments' },
    { label: tournament?.name ?? '' },
  ]);

  return {
    tournament,
    isPending,
    isError,
    error,
    tabs,
    activeTab,
    setTab,
    registerGoalsMatchId,
    openRegisterGoals: setRegisterGoalsMatchId,
    handleRegisterGoalsOpenChange,
  };
};
