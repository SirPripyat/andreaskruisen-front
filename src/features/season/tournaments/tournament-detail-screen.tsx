import type { ReactNode } from 'react';
import { useState } from 'react';
import { useParams } from 'react-router';
import { Skeleton, Tabs, TabsList, TabsPanel, TabsTab } from '@/components/ui';
import { useBreadcrumbItems } from '@/hooks';
import { getErrorMessage } from '@/lib';
import {
  RegisterMatchGoalsDrawer,
  TopAssistsTab,
  TopScorersTab,
  TournamentBracket,
  TournamentDetailDashboard,
  TournamentFixtures,
  TournamentGroupStandings,
} from './components';
import {
  type TournamentDetailTab,
  useTournament,
  useTournamentDetailTabs,
} from './hooks';

type TabItem = {
  value: TournamentDetailTab;
  label: string;
  visible?: boolean;
  content: ReactNode;
};

const getGroupTabLabel = (isLeague: boolean, isChampions: boolean) => {
  if (isLeague) return 'Tabela';
  if (isChampions) return 'Fase de liga';
  return 'Fase de grupos';
};

export const TournamentDetailScreen = () => {
  const { id } = useParams<{ id: string }>();

  const [registerGoalsMatchId, setRegisterGoalsMatchId] = useState<
    string | null
  >(null);

  const { data, isPending, isError, error } = useTournament(id);

  const tournamentFormat = data?.format;
  const isLeague = tournamentFormat === 'LEAGUE';
  const isChampions = tournamentFormat === 'CHAMPIONS';
  const hasGroupTable =
    tournamentFormat === 'GROUP_STAGE_KNOCKOUT' || isLeague || isChampions;

  const { tab, setTab } = useTournamentDetailTabs(
    hasGroupTable ? 'groups' : 'knockout',
  );

  useBreadcrumbItems([
    { label: 'Torneios', href: '/tournaments' },
    { label: data?.name ?? '' },
  ]);

  const tabItems: TabItem[] = [
    {
      value: 'groups',
      label: getGroupTabLabel(isLeague, isChampions),
      visible: hasGroupTable,
      content: <TournamentGroupStandings />,
    },
    {
      value: 'knockout',
      label: 'Mata-mata',
      // Liga não tem fase eliminatória — não há o que mostrar aqui.
      visible: !isLeague,
      content: <TournamentBracket onRegisterGoals={setRegisterGoalsMatchId} />,
    },
    {
      value: 'matches',
      label: 'Jogos',
      content: <TournamentFixtures onRegisterGoals={setRegisterGoalsMatchId} />,
    },
    {
      value: 'scorers',
      label: 'Artilheiros',
      content: <TopScorersTab />,
    },
    {
      value: 'assists',
      label: 'Líder de assistências',
      content: <TopAssistsTab />,
    },
  ];

  const handleRegisterGoalsOpenChange = (open: boolean) => {
    if (!open) setRegisterGoalsMatchId(null);
  };

  const visibleTabItems = tabItems.filter((item) => item.visible !== false);

  return (
    <>
      {isPending && (
        <div className="flex flex-col gap-4">
          <Skeleton className="h-8 w-64" />
          <Skeleton className="h-5 w-40" />
        </div>
      )}

      {!isPending && (isError || !data) && (
        <p className="text-sm text-destructive">
          {getErrorMessage(error, 'Não foi possível carregar o torneio.')}
        </p>
      )}

      {!isPending && data && (
        <>
          <Tabs
            value={tab}
            onValueChange={(value) => setTab(value as TournamentDetailTab)}
            className={'w-full items-center'}
          >
            <div className={'flex w-full flex-col gap-3 pb-3'}>
              <TournamentDetailDashboard />

              <TabsList className="self-center">
                {visibleTabItems.map((item) => (
                  <TabsTab key={item.value} value={item.value}>
                    {item.label}
                  </TabsTab>
                ))}
              </TabsList>
            </div>

            {visibleTabItems.map((item) => (
              <TabsPanel key={item.value} value={item.value}>
                {item.content}
              </TabsPanel>
            ))}
          </Tabs>

          <RegisterMatchGoalsDrawer
            key={registerGoalsMatchId}
            tournamentId={data.id}
            matchId={registerGoalsMatchId}
            open={!!registerGoalsMatchId}
            onOpenChange={handleRegisterGoalsOpenChange}
          />
        </>
      )}
    </>
  );
};
