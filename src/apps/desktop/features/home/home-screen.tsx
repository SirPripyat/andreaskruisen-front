import {
  DashboardMarketCard,
  DashboardMyTeamCard,
  DashboardNegotiationsCard,
  DashboardNextMatchesCard,
  DashboardNextMatchHighlight,
  DashboardSeasonPicker,
  DashboardSquadCard,
  DashboardStatusPills,
  DashboardTournamentCard,
  Greeting,
  useDashboard,
} from '@/shared/features/home';

export const HomeScreen = () => {
  const { season, windowStatus, isWindowStatusPending, dashboard } =
    useDashboard();

  if (!season.isSelected) {
    return (
      <div className={'flex flex-1 flex-col gap-6'}>
        <DashboardSeasonPicker
          seasons={season.data}
          isPending={season.isLoading}
          onSelect={season.onSelect}
          isSelecting={season.isSelecting}
        />
      </div>
    );
  }

  const data = dashboard.data?.hasTeam ? dashboard.data : undefined;

  return (
    <div className={'mx-auto flex w-full max-w-336 flex-1 flex-col gap-6'}>
      <header className={'flex flex-wrap items-end justify-between gap-4'}>
        <Greeting />

        <DashboardStatusPills
          windowStatus={windowStatus}
          isWindowStatusPending={isWindowStatusPending}
          coins={data?.team.coins}
          couponBalance={data?.team.couponBalance}
        />
      </header>

      {!dashboard.isLoading && !data ? (
        <p className={'text-muted-foreground text-sm'}>
          Você ainda não foi vinculado a um time nesta temporada. Peça pro admin
          te adicionar a uma equipe.
        </p>
      ) : (
        <>
          <div className={'flex flex-wrap overflow-hidden'}>
            <DashboardMyTeamCard
              className={'min-w-0 flex-2/3 rounded-l-2xl'}
              team={data?.team}
              isPending={dashboard.isLoading}
            />

            <DashboardNextMatchHighlight
              className={'min-w-0 flex-1/3 rounded-r-2xl'}
              team={data?.team}
              match={data?.nextMatches[0]}
              isPending={dashboard.isLoading}
            />
          </div>

          <div
            className={
              'grid grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] gap-4'
            }
          >
            <DashboardTournamentCard
              tournament={data?.tournament}
              isPending={dashboard.isLoading}
            />
            <DashboardSquadCard
              teamId={data?.team.id}
              squad={data?.squad}
              isPending={dashboard.isLoading}
            />
            <DashboardNegotiationsCard
              negotiations={data?.negotiations}
              isPending={dashboard.isLoading}
            />
          </div>

          <div
            className={
              'grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] gap-4'
            }
          >
            <DashboardNextMatchesCard
              matches={data?.nextMatches}
              isPending={dashboard.isLoading}
            />
            <DashboardMarketCard
              transfers={data?.market}
              isPending={dashboard.isLoading}
            />
          </div>
        </>
      )}
    </div>
  );
};
