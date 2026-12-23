import { Skeleton, Tabs, TabsList, TabsPanel, TabsTab } from '@/components/ui';
import { getErrorMessage } from '@/lib';
import { SimulateMatchesDialog } from '@/shared/features/tournaments';
import {
  AssistsTab,
  DetailHero,
  DetailPageHeader,
  DetailPhaseBar,
  DetailStats,
  FixturesTab,
  KnockoutTab,
  MvpTab,
  RegisterMatchGoalsDrawer,
  ScorersTab,
  StandingsTab,
} from './components';
import { useDesktopTournamentDetailScreen } from './hooks';

export const TournamentDetailScreen = () => {
  const {
    tournament,
    isPending,
    error,
    tabs,
    activeTab,
    setTab,
    registerGoalsMatchId,
    openRegisterGoals,
    handleRegisterGoalsOpenChange,
    simulate,
    simulateMatches,
  } = useDesktopTournamentDetailScreen();

  if (isPending)
    return (
      <div className={'flex flex-col gap-6'}>
        <Skeleton className={'h-20 w-96'} />
        <Skeleton className={'h-80 w-full rounded-2xl'} />
        <Skeleton className={'h-24 w-full rounded-2xl'} />
        <Skeleton className={'h-96 w-full rounded-2xl'} />
      </div>
    );

  if (!tournament)
    return (
      <p className={'text-destructive text-sm'}>
        {getErrorMessage(error, 'Não foi possível carregar o torneio.')}
      </p>
    );

  return (
    <>
      <DetailPageHeader tournament={tournament} />

      <DetailHero tournament={tournament} onRegisterGoals={openRegisterGoals} />

      <DetailStats tournament={tournament} />

      <DetailPhaseBar tournament={tournament} />

      <Tabs value={activeTab} onValueChange={setTab} className={'contents'}>
        <TabsList
          variant={'chips'}
          aria-label={'Seções do torneio'}
          className={'flex-wrap'}
        >
          {tabs.map((option) => (
            <TabsTab key={option.value} value={option.value}>
              {option.label}
            </TabsTab>
          ))}
        </TabsList>

        <TabsPanel value={'groups'}>
          <StandingsTab
            tournament={tournament}
            onSeeAllMatches={() => setTab('matches')}
            onSeeAllScorers={() => setTab('scorers')}
          />
        </TabsPanel>

        <TabsPanel value={'knockout'}>
          <KnockoutTab
            tournament={tournament}
            onRegisterGoals={openRegisterGoals}
          />
        </TabsPanel>

        <TabsPanel value={'matches'}>
          <FixturesTab
            tournament={tournament}
            onRegisterGoals={openRegisterGoals}
          />
        </TabsPanel>

        <TabsPanel value={'scorers'}>
          <ScorersTab tournament={tournament} />
        </TabsPanel>

        <TabsPanel value={'assists'}>
          <AssistsTab tournament={tournament} />
        </TabsPanel>

        <TabsPanel value={'mvp'}>
          <MvpTab tournament={tournament} />
        </TabsPanel>
      </Tabs>

      <RegisterMatchGoalsDrawer
        key={registerGoalsMatchId}
        tournamentId={tournament.id}
        matchId={registerGoalsMatchId}
        open={!!registerGoalsMatchId}
        onOpenChange={handleRegisterGoalsOpenChange}
      />

      <SimulateMatchesDialog
        open={simulate.isOpen}
        onOpenChange={simulate.handleOpenChange}
        matchIds={simulate.dialogIds}
        matches={simulateMatches}
        isPending={simulate.isPending}
        onConfirm={simulate.confirm}
      />
    </>
  );
};
