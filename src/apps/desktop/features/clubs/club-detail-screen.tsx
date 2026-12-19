import {
  Skeleton,
  Tabs,
  TabsList,
  TabsPanel,
  TabsTab,
  TabsTabCount,
} from '@/components/ui';
import { getErrorMessage } from '@/lib';
import {
  ClubCoinsTab,
  ClubHero,
  ClubLineupTab,
  ClubOverviewTab,
  ClubRosterTab,
  ClubStats,
  ClubTitlesTab,
  ClubTransfersTab,
} from './components';
import { useDesktopClubDetailScreen } from './hooks';

export const ClubDetailScreen = () => {
  const {
    club,
    isPending,
    error,
    manager,
    isMine,
    tabs,
    activeTab,
    setTab,
    titles,
    isTitlesPending,
    transfers,
    isTransfersPending,
    coinTransactions,
    isCoinTransactionsPending,
  } = useDesktopClubDetailScreen();

  if (isPending)
    return (
      <div className={'flex flex-col gap-6'}>
        <Skeleton className={'h-80 w-full rounded-2xl'} />
        <Skeleton className={'h-28 w-full rounded-2xl'} />
        <Skeleton className={'h-10 w-[36rem] rounded-full'} />
        <Skeleton className={'h-96 w-full rounded-2xl'} />
      </div>
    );

  if (!club)
    return (
      <p className={'text-destructive text-sm'}>
        {getErrorMessage(error, 'Não foi possível carregar o time.')}
      </p>
    );

  return (
    <>
      <ClubHero
        club={club}
        managerName={manager?.name ?? club.owner?.name ?? null}
        isMine={isMine}
      />

      <ClubStats club={club} />

      <Tabs value={activeTab} onValueChange={setTab} className={'contents'}>
        <TabsList
          variant={'chips'}
          aria-label={'Seções do time'}
          className={'flex-wrap'}
        >
          {tabs.map((option) => (
            <TabsTab key={option.value} value={option.value}>
              {option.label}
              {option.count !== undefined && (
                <TabsTabCount>{option.count}</TabsTabCount>
              )}
            </TabsTab>
          ))}
        </TabsList>

        <TabsPanel value={'overview'}>
          <ClubOverviewTab club={club} />
        </TabsPanel>
        <TabsPanel value={'roster'}>
          <ClubRosterTab teamId={club.id} />
        </TabsPanel>
        <TabsPanel value={'lineup'}>
          <ClubLineupTab managerId={manager?.id ?? club.owner?.id ?? null} />
        </TabsPanel>
        <TabsPanel value={'titles'}>
          <ClubTitlesTab titles={titles} isPending={isTitlesPending} />
        </TabsPanel>
        <TabsPanel value={'transfers'}>
          <ClubTransfersTab
            teamId={club.id}
            transfers={transfers}
            isPending={isTransfersPending}
          />
        </TabsPanel>
        <TabsPanel value={'coins'}>
          <ClubCoinsTab
            balance={club.coins}
            couponBalance={club.couponBalance}
            transactions={coinTransactions}
            isPending={isCoinTransactionsPending}
          />
        </TabsPanel>
      </Tabs>
    </>
  );
};
