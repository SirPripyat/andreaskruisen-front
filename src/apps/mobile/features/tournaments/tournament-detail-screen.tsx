import { useNavigate } from 'react-router';
import { useHeaderAction } from '@/apps/mobile/components';
import { FilterChips } from '@/components';
import { createSheetHandle, Skeleton } from '@/components/ui';
import type { Tournament } from '@/features/season/tournaments';
import { getErrorMessage } from '@/lib';
import {
  AssistsTab,
  FixturesTab,
  KnockoutTab,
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

      <FilterChips
        size={'lg'}
        ariaLabel={'Seções do torneio'}
        value={activeTab}
        onChange={setTab}
        options={tabs}
        className={'-mx-4 px-4'}
      />

      {activeTab === 'groups' && <StandingsTab tournament={tournament} />}
      {activeTab === 'knockout' && (
        <KnockoutTab
          tournament={tournament}
          onRegisterGoals={openRegisterGoals}
        />
      )}
      {activeTab === 'matches' && (
        <FixturesTab
          tournament={tournament}
          onRegisterGoals={openRegisterGoals}
        />
      )}
      {activeTab === 'scorers' && <ScorersTab tournament={tournament} />}
      {activeTab === 'assists' && <AssistsTab tournament={tournament} />}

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
