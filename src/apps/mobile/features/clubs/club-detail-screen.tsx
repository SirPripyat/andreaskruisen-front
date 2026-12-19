import {
  Skeleton,
  Tabs,
  TabsList,
  TabsPanel,
  TabsTab,
  TabsTabCount,
} from '@/components/ui';
import { TeamLineupTab } from '@/features/season/team-detail';
import { getErrorMessage } from '@/lib';
import {
  ClubCoinsTab,
  ClubHero,
  ClubLastMatchCard,
  ClubOverviewTab,
  ClubRosterTab,
  ClubStats,
  ClubTitlesTab,
  ClubTransfersTab,
} from './components';
import { useMobileClubDetailScreen } from './hooks';

export const ClubDetailScreen = () => {
  const {
    club,
    isPending,
    error,
    manager,
    tabs,
    tab,
    setTab,
    titles,
    isTitlesPending,
    transfers,
    isTransfersPending,
    coinTransactions,
    isCoinTransactionsPending,
  } = useMobileClubDetailScreen();

  if (isPending)
    return (
      <div className={'flex flex-col gap-6'}>
        <Skeleton className={'h-56 w-full rounded-2xl'} />
        <Skeleton className={'h-24 w-full rounded-2xl'} />
        <Skeleton className={'h-10 w-full rounded-full'} />
        <Skeleton className={'h-80 w-full rounded-2xl'} />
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
      <ClubHero club={club} managerName={manager?.name ?? null} />

      <ClubStats club={club} />

      <ClubLastMatchCard club={club} />

      <Tabs value={tab} onValueChange={setTab} className={'contents'}>
        {/* Com 6 abas, os chips ficam presos logo abaixo do header ao rolar. */}
        <div
          className={
            'sticky top-[calc(env(safe-area-inset-top)+4rem)] z-20 -mx-4 bg-card/85 py-2 backdrop-blur-xl'
          }
        >
          <TabsList
            variant={'chips'}
            aria-label={'Seções do time'}
            className={'px-4'}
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
        </div>

        <TabsPanel value={'overview'}>
          <ClubOverviewTab club={club} />
        </TabsPanel>
        <TabsPanel value={'roster'}>
          <ClubRosterTab teamId={club.id} />
        </TabsPanel>
        <TabsPanel value={'lineup'}>
          <TeamLineupTab managerId={manager?.id ?? null} />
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
