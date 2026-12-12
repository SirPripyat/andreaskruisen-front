import { useParams } from 'react-router';
import { useClub, useClubTitles } from '@/features/season/clubs';
import { useCoinTransactions, useSeasonSquads } from '@/features/season/squads';
import {
  type TeamDetailTab,
  useTeamDetailTabs,
} from '@/features/season/team-detail';
import { useBreadcrumbItems } from '@/hooks';
import { useTransfers } from '@/shared/features/transfers';

const TAB_LABELS: Record<TeamDetailTab, string> = {
  overview: 'Visão geral',
  roster: 'Plantel',
  lineup: 'Escalação',
  titles: 'Títulos',
  transfers: 'Transferências',
  coins: 'Extrato',
};

export const useMobileClubDetailScreen = () => {
  const { id } = useParams<{ id: string }>();
  const { data: club, isPending, error } = useClub(id);
  const { data: seasonSquads } = useSeasonSquads();
  const { tab, setTab } = useTeamDetailTabs('overview');

  // Títulos sempre: a contagem aparece no chip da aba.
  const { data: titles, isPending: isTitlesPending } = useClubTitles(id);
  const { data: transfers, isPending: isTransfersPending } = useTransfers(
    {},
    tab === 'transfers',
  );
  const { data: coinTransactions, isPending: isCoinTransactionsPending } =
    useCoinTransactions(id, tab === 'coins');

  const manager =
    seasonSquads?.find((squad) => squad.team.id === id)?.user ?? null;

  const tabs = (Object.keys(TAB_LABELS) as TeamDetailTab[]).map((value) => ({
    value,
    label: TAB_LABELS[value],
    count: value === 'titles' && titles?.length ? titles.length : undefined,
  }));

  useBreadcrumbItems([
    { label: 'Times', href: '/clubs' },
    { label: club?.name ?? '' },
  ]);

  return {
    club,
    isPending,
    error,
    manager,
    tabs,
    tab,
    setTab,
    titles: titles ?? [],
    isTitlesPending,
    transfers: transfers ?? [],
    isTransfersPending,
    coinTransactions: coinTransactions ?? [],
    isCoinTransactionsPending,
  };
};
