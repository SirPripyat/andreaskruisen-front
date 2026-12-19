import { PlusIcon } from 'lucide-react';
import { Button, PageHeader } from '@/components';
import {
  Tabs,
  TabsList,
  TabsPanel,
  TabsTab,
  TabsTabCount,
} from '@/components/ui';
import {
  MarketEmptyState,
  MarketHero,
  MarketNegotiations,
  MarketStatsStrip,
  MarketTimeline,
  NegotiateDrawer,
  NewOperationMenu,
} from './components';
import { useDesktopTransfersScreen } from './hooks';

export const TransfersScreen = () => {
  const {
    tab,
    setTab,
    kicker,
    seasonId,
    openWindow,
    isWindowClosed,
    isWindowStatusPending,
    canOperate,
    coins,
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
    closeOperation,
  } = useDesktopTransfersScreen();

  return (
    <>
      <NewOperationMenu
        open={isMenuOpen}
        anchor={menuAnchor}
        onOpenChange={setIsMenuOpen}
        openWindow={openWindow}
        coins={coins}
        onSelect={startOperation}
      />
      <NegotiateDrawer
        seasonId={seasonId}
        windowClosed={isWindowClosed}
        initialMode={operation ?? 'direct'}
        open={operation !== null}
        onOpenChange={(open) => !open && closeOperation()}
      />

      <PageHeader
        title={'Mercado'}
        description={kicker}
        actions={
          <Button
            disabled={!canOperate}
            onClick={(event) => openMenu(event.currentTarget)}
          >
            <PlusIcon />
            {'Nova operação'}
          </Button>
        }
      />

      <MarketHero
        isPending={isWindowStatusPending}
        openWindow={openWindow}
        summary={summary}
        insights={insights}
        awaiting={awaiting}
        coins={coins}
        onSeeNegotiations={() => setTab('negotiations')}
      />

      {openWindow && <MarketStatsStrip insights={insights} coins={coins} />}

      <Tabs value={tab} onValueChange={setTab} className={'contents'}>
        <TabsList
          variant={'chips'}
          aria-label={'Visão do mercado'}
          className={'flex-wrap'}
        >
          <TabsTab value={'timeline'}>
            Transferências
            <TabsTabCount>{timelineCount}</TabsTabCount>
          </TabsTab>
          <TabsTab value={'negotiations'}>
            Negociações
            <TabsTabCount>{negotiationsCount}</TabsTabCount>
          </TabsTab>
        </TabsList>

        <TabsPanel value={'timeline'}>
          <MarketTimeline
            emptyState={
              <MarketEmptyState
                isWindowClosed={isWindowClosed}
                canOperate={canOperate}
                onStart={startOperation}
              />
            }
          />
        </TabsPanel>

        <TabsPanel value={'negotiations'}>
          <MarketNegotiations />
        </TabsPanel>
      </Tabs>
    </>
  );
};
