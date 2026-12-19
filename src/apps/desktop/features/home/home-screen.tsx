import { PageHeader } from '@/components';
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
  const { season, dashboard, userName } = useDashboard();

  if (!season.isSelected) {
    return (
      <DashboardSeasonPicker
        seasons={season.data}
        isPending={season.isLoading}
        onSelect={season.onSelect}
        isSelecting={season.isSelecting}
      />
    );
  }

  const data = dashboard.data?.hasTeam ? dashboard.data : undefined;

  const hasTeam = !dashboard.isLoading && data;

  return (
    <>
      <PageHeader title={userName} />

      {!hasTeam && (
        <p className={'text-muted-foreground text-sm'}>
          Você ainda não foi vinculado a um time nesta temporada. Peça pro admin
          te adicionar a uma equipe.
        </p>
      )}

      {hasTeam && (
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
    </>
  );
};
