import { useParams } from 'react-router';
import { useClub, useClubTitles } from '@/features/season/clubs';
import { useCoinTransactions, useSeasonSquads } from '@/features/season/squads';
import {
  type TeamDetailTab,
  useTeamDetailTabs,
} from '@/features/season/team-detail';
import { useTransfers } from '@/features/season/transfers';
import { useBreadcrumbItems } from '@/hooks';
import { useUserStore } from '@/stores';

const TAB_LABELS: Record<TeamDetailTab, string> = {
  overview: 'Visão geral',
  roster: 'Plantel',
  lineup: 'Escalação',
  titles: 'Títulos',
  transfers: 'Transferências',
  coins: 'Extrato',
};

export const useDesktopClubDetailScreen = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useUserStore();
  const { data: club, isPending, error } = useClub(id);
  const { data: seasonSquads } = useSeasonSquads();
  const { tab, setTab } = useTeamDetailTabs('overview');

  // Times sem treinador (CPU) não têm saldo, então não há extrato.
  const hasCoins = club ? club.coins !== null : true;
  const activeTab = tab === 'coins' && !hasCoins ? 'overview' : tab;

  // Títulos sempre: a contagem aparece no chip da aba.
  const { data: titles, isPending: isTitlesPending } = useClubTitles(id);
  const { data: transfers, isPending: isTransfersPending } = useTransfers(
    {},
    activeTab === 'transfers',
  );
  const { data: coinTransactions, isPending: isCoinTransactionsPending } =
    useCoinTransactions(id, activeTab === 'coins');

  const manager =
    seasonSquads?.find((squad) => squad.team.id === id)?.user ?? null;
  const isMine = !!id && user?.teamId === id;

  const tabs = (Object.keys(TAB_LABELS) as TeamDetailTab[])
    .filter((value) => value !== 'coins' || hasCoins)
    .map((value) => ({
      value,
      label: TAB_LABELS[value],
      count: value === 'titles' && titles?.length ? titles.length : undefined,
    }));

  useBreadcrumbItems([
    { label: 'Times', href: '/teams' },
    { label: club?.name ?? '' },
  ]);

  return {
    club,
    isPending,
    error,
    manager,
    isMine,
    tabs,
    activeTab,
    setTab,
    titles: titles ?? [],
    isTitlesPending,
    transfers: transfers ?? [],
    isTransfersPending,
    coinTransactions: coinTransactions ?? [],
    isCoinTransactionsPending,
  };
};
