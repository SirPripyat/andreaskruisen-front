import {
  createSheetHandle,
  Tabs,
  TabsList,
  TabsPanel,
  TabsTab,
  TabsTabCount,
} from '@/components/ui';
import { useMarketTabs, useTransfersScreen } from '@/shared/features/transfers';
import { useHeaderAction } from '@/shared/layout';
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

      <Tabs value={tab} onValueChange={setTab} className={'contents'}>
        <TabsList
          variant={'chips'}
          aria-label={'Visão do mercado'}
          className={'-mx-4 px-4'}
        >
          <TabsTab value={'timeline'}>
            {'Transferências'}
            <TabsTabCount>{timelineCount}</TabsTabCount>
          </TabsTab>
          <TabsTab value={'negotiations'}>
            {'Negociações'}
            <TabsTabCount>{negotiationsCount}</TabsTabCount>
          </TabsTab>
        </TabsList>

        <TabsPanel value={'timeline'}>
          <MarketTimelineList />
        </TabsPanel>
        <TabsPanel value={'negotiations'}>
          <MarketNegotiationList />
        </TabsPanel>
      </Tabs>
    </>
  );
};
