import { useNavigate } from 'react-router';
import {
  createSheetHandle,
  Skeleton,
  Tabs,
  TabsList,
  TabsPanel,
  TabsTab,
} from '@/components/ui';
import type { Tournament } from '@/features/season/tournaments';
import { getErrorMessage } from '@/lib';
import { useHeaderAction } from '@/shared/layout';
import {
  AssistsTab,
  FixturesTab,
  KnockoutTab,
  MvpTab,
  RegisterMatchGoalsSheet,
  ScorersTab,
  StandingsTab,
  TournamentActionsSheet,
  TournamentHero,
  TournamentOverview,
  TournamentStats,
} from './components';
import { useMobileTournamentDetailScreen } from './hooks';

const actionsHandle = createSheetHandle<Tournament>();

export const TournamentDetailScreen = () => {
  const navigate = useNavigate();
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
  } = useMobileTournamentDetailScreen();

  useHeaderAction({
    label: 'Ações do torneio',
    icon: 'more',
    disabled: !tournament,
    onClick: () => tournament && actionsHandle.openWithPayload(tournament),
  });

  if (isPending)
    return (
      <div className={'flex flex-col gap-6'}>
        <Skeleton className={'h-44 w-full rounded-2xl'} />
        <Skeleton className={'h-10 w-full rounded-full'} />
        <Skeleton className={'h-80 w-full rounded-2xl'} />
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
      <TournamentActionsSheet
        handle={actionsHandle}
        hideOpenLink={true}
        onDeleted={() => navigate('/tournaments', { replace: true })}
      />

      <TournamentHero tournament={tournament} />

      <TournamentStats tournament={tournament} />

      <TournamentOverview
        tournament={tournament}
        onRegisterGoals={openRegisterGoals}
      />

      <Tabs value={activeTab} onValueChange={setTab} className={'contents'}>
        <TabsList
          variant={'chips'}
          aria-label={'Seções do torneio'}
          className={'-mx-4 px-4'}
        >
          {tabs.map((option) => (
            <TabsTab key={option.value} value={option.value}>
              {option.label}
            </TabsTab>
          ))}
        </TabsList>

        <TabsPanel value={'groups'}>
          <StandingsTab tournament={tournament} />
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

      <RegisterMatchGoalsSheet
        key={registerGoalsMatchId}
        tournamentId={tournament.id}
        matchId={registerGoalsMatchId}
        open={!!registerGoalsMatchId}
        onOpenChange={handleRegisterGoalsOpenChange}
      />
    </>
  );
};
