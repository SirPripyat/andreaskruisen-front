import { useState } from 'react';
import { useMeCoins } from '@/features/season/clubs';
import { useTransfers } from '@/features/season/transfers';
import { pluralize } from '@/lib';
import {
  type NegotiateMode,
  useMarketNegotiationSections,
  useMarketSummary,
  useMarketTabs,
  useTransfersScreen,
} from '@/shared/features/transfers';
import { useHeaderAction } from '@/shared/layout';
import { getMarketInsights } from '../utils';

const describeTradeCount = (count: number) => {
  if (count === 0) return 'nenhuma transferência ainda';
  return `${count} ${pluralize(count, 'transferência', 'transferências')}`;
};

export const useDesktopTransfersScreen = () => {
  const { tab, setTab } = useMarketTabs('timeline');
  const [operation, setOperation] = useState<NegotiateMode | null>(null);

  const {
    selectedSeason,
    myTeamId,
    windowStatus,
    isWindowClosed,
    isWindowStatusPending,
    timelineCount,
    negotiationsCount,
  } = useTransfersScreen();

  const { data: meCoins } = useMeCoins();
  const { data: transfers } = useTransfers();
  const summary = useMarketSummary();
  const negotiations = useMarketNegotiationSections();

  const insights = getMarketInsights(transfers ?? [], myTeamId);

  const openWindow = windowStatus?.open ?? null;
  const canOperate = Boolean(selectedSeason?.id) && !isWindowClosed;

  useHeaderAction({
    label: 'Nova operação',
    onClick: () => setOperation('direct'),
    disabled: !canOperate,
  });

  const kicker = [
    openWindow && `Janela #${openWindow.sequence}`,
    describeTradeCount(timelineCount),
  ]
    .filter(Boolean)
    .join(' · ');

  const awaiting =
    negotiations.sections.find((section) => section.key === 'received')
      ?.negotiations ?? [];

  return {
    tab,
    setTab,
    kicker,
    seasonId: selectedSeason?.id,
    openWindow,
    isWindowClosed,
    isWindowStatusPending,
    canOperate,
    coins: meCoins?.hasTeam ? meCoins.coins : undefined,
    summary,
    insights,
    awaiting,
    timelineCount,
    negotiationsCount,
    operation,
    // Sem menu de escolha no desktop: o drawer abre e o tipo troca pelas
    // abas dele.
    startOperation: setOperation,
    closeOperation: () => setOperation(null),
  };
};
