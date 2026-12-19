import {
  DashboardMarketCard,
  DashboardMyTeamCard,
  DashboardNegotiationsCard,
  DashboardNextMatchesCard,
  DashboardNextMatchHighlight,
  DashboardSeasonPicker,
  DashboardSquadCard,
  DashboardTournamentCard,
  useDashboard,
} from '@/shared/features/home';

export const HomeScreen = () => {
  const { season, dashboard } = useDashboard();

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
    <div className={'flex flex-1 flex-col gap-4'}>
      {!dashboard.isLoading && !data ? (
        <p className={'text-muted-foreground text-sm'}>
          Você ainda não foi vinculado a um time nesta temporada. Peça pro admin
          te adicionar a uma equipe.
        </p>
      ) : (
        <div className={'flex flex-col gap-4'}>
          <DashboardMyTeamCard
            className="rounded-2xl"
            team={data?.team}
            isPending={dashboard.isLoading}
          />

          <DashboardNextMatchHighlight
            className={'rounded-2xl'}
            team={data?.team}
            match={data?.nextMatches[0]}
            isPending={dashboard.isLoading}
          />

          <DashboardNegotiationsCard
            negotiations={data?.negotiations}
            isPending={dashboard.isLoading}
          />

          <DashboardTournamentCard
            tournament={data?.tournament}
            isPending={dashboard.isLoading}
          />

          <DashboardSquadCard
            variant={'tiles'}
            teamId={data?.team.id}
            squad={data?.squad}
            isPending={dashboard.isLoading}
          />

          <DashboardNextMatchesCard
            matches={data?.nextMatches}
            isPending={dashboard.isLoading}
          />

          <DashboardMarketCard
            transfers={data?.market}
            isPending={dashboard.isLoading}
          />
        </div>
      )}
    </div>
  );
};
