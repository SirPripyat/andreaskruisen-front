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
  PlayerAttributesTab,
  PlayerHero,
  PlayerPositionsTab,
  PlayerSimilarTab,
  PlayerStats,
} from './components';
import { useDesktopPlayerDetailScreen } from './hooks';

export const PlayerDetailScreen = () => {
  const {
    player,
    isPending,
    error,
    isGoalkeeper,
    tabs,
    tab,
    setTab,
    similarPlayers,
    isSimilarPending,
  } = useDesktopPlayerDetailScreen();

  if (isPending)
    return (
      <div className={'flex flex-col gap-6'}>
        <Skeleton className={'h-80 w-full rounded-2xl'} />
        <Skeleton className={'h-28 w-full rounded-2xl'} />
        <Skeleton className={'h-10 w-96 rounded-full'} />
        <Skeleton className={'h-96 w-full rounded-2xl'} />
      </div>
    );

  if (!player)
    return (
      <p className={'text-destructive text-sm'}>
        {getErrorMessage(error, 'Não foi possível carregar o jogador.')}
      </p>
    );

  return (
    <>
      <PlayerHero player={player} isGoalkeeper={isGoalkeeper} />

      <PlayerStats rating={player.latestRating} />

      <Tabs value={tab} onValueChange={setTab} className={'contents'}>
        <TabsList
          variant={'chips'}
          aria-label={'Seções do jogador'}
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

        <TabsPanel value={'attributes'}>
          <PlayerAttributesTab
            rating={player.latestRating}
            isGoalkeeper={isGoalkeeper}
          />
        </TabsPanel>
        <TabsPanel value={'positions'}>
          <PlayerPositionsTab rating={player.latestRating} />
        </TabsPanel>
        <TabsPanel value={'players'}>
          <PlayerSimilarTab
            players={similarPlayers}
            isPending={isSimilarPending}
          />
        </TabsPanel>
      </Tabs>
    </>
  );
};
