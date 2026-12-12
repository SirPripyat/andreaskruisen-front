import type { ReactNode } from 'react';
import { useHeaderAction } from '@/apps/mobile/components';
import { FilterChips } from '@/components';
import { createSheetHandle } from '@/components/ui';
import {
  type MarketTab,
  useMarketTabs,
  useTransfersScreen,
} from '@/shared/features/transfers';
import {
  CpuTransferWizard,
  DirectNegotiationWizard,
  MarketActionsSheet,
  MarketNegotiationList,
  MarketTimelineList,
  MarketWindowCard,
} from './components';

const actionsHandle = createSheetHandle();
const directHandle = createSheetHandle();
const cpuHandle = createSheetHandle();

const openActions = () => actionsHandle.open(null);

const TAB_CONTENT: Record<MarketTab, ReactNode> = {
  timeline: <MarketTimelineList />,
  negotiations: <MarketNegotiationList />,
};

export const TransfersScreen = () => {
  const { tab, setTab } = useMarketTabs('timeline');

  const {
    selectedSeason,
    isWindowClosed,
    isWindowStatusPending,
    windowStatus,
    timelineCount,
    negotiationsCount,
  } = useTransfersScreen();

  useHeaderAction({ label: 'Nova operação', onClick: openActions });

  return (
    <>
      <MarketActionsSheet
        handle={actionsHandle}
        windowStatus={windowStatus}
        isDisabled={!selectedSeason?.id || isWindowClosed}
        onDirectNegotiation={() => directHandle.open(null)}
        onCpuTransfer={() => cpuHandle.open(null)}
      />
      <DirectNegotiationWizard
        seasonId={selectedSeason?.id}
        windowClosed={isWindowClosed}
        handle={directHandle}
      />
      <CpuTransferWizard
        seasonId={selectedSeason?.id}
        windowClosed={isWindowClosed}
        handle={cpuHandle}
      />

      <MarketWindowCard
        windowStatus={windowStatus}
        isPending={isWindowStatusPending}
        onRespond={() => setTab('negotiations')}
      />

      <FilterChips
        size={'lg'}
        ariaLabel={'Visão do mercado'}
        value={tab}
        onChange={setTab}
        options={[
          {
            value: 'timeline',
            label: 'Transferências',
            count: timelineCount,
          },
          {
            value: 'negotiations',
            label: 'Negociações',
            count: negotiationsCount,
          },
        ]}
        className={'-mx-4 px-4'}
      />

      {TAB_CONTENT[tab]}
    </>
  );
};
