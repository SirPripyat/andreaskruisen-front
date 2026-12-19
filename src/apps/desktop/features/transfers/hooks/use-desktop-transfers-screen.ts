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
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [menuAnchor, setMenuAnchor] = useState<HTMLElement | null>(null);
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

  const openMenu = (anchor: HTMLElement | null) => {
    setMenuAnchor(anchor);
    setIsMenuOpen(true);
  };

  useHeaderAction({
    label: 'Nova operação',
    onClick: () =>
      openMenu(document.querySelector<HTMLElement>('[data-header-action]')),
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

  const startOperation = (mode: NegotiateMode) => {
    setIsMenuOpen(false);
    setOperation(mode);
  };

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
    isMenuOpen,
    setIsMenuOpen,
    menuAnchor,
    openMenu,
    operation,
    startOperation,
    closeOperation: () => setOperation(null),
  };
};
