import { AwardIcon } from 'lucide-react';
import { Link } from 'react-router';
import {
  Button,
  createSheetHandle,
  PageHeader,
  SectionHeading,
  Skeleton,
  Tabs,
  TabsList,
  TabsPanel,
  TabsTab,
  TabsTabCount,
} from '@/components';
import { pluralize } from '@/lib';
import {
  TournamentCard,
  useTournamentsScreen,
} from '@/shared/features/tournaments';
import { useHeaderAction } from '@/shared/layout';
import {
  CreateTournamentDrawer,
  FeaturedTournament,
  LiveProgress,
  TournamentActionsMenu,
  TournamentsEmptyState,
} from './components';
import { useFeaturedTournament } from './hooks';

const SKELETON_COUNT = 6;

const createHandle = createSheetHandle();

const openCreate = () => createHandle.open(null);

const GRID_CLASS =
  'grid grid-cols-[repeat(auto-fill,minmax(min(100%,340px),1fr))] gap-4';

export const TournamentsScreen = () => {
  const {
    selectedSeason,
    tournaments,
    isPending,
    isError,
    hasTournaments,
    totalCount,
    statusFilter,
    setStatusFilter,
    filterOptions,
    sections,
  } = useTournamentsScreen();
  const { featured, otherOngoing } = useFeaturedTournament(tournaments);

  useHeaderAction({
    label: 'Criar torneio',
    onClick: openCreate,
    disabled: !selectedSeason?.id,
  });

  const kicker = [
    !isPending &&
      `${totalCount} ${pluralize(totalCount, 'torneio', 'torneios')}`,
  ]
    .filter(Boolean)
    .join(' · ');

  return (
    <>
      <PageHeader
        title="Torneios"
        description={kicker}
        actions={
          <div className={'flex flex-wrap items-center gap-2'}>
            <Button
              variant={'outline'}
              className={'h-10 px-3.5'}
              render={<Link to={'/hall-of-fame'} />}
              nativeButton={false}
            >
              <AwardIcon className={'text-value'} />
              {'Hall da Fama'}
            </Button>
            {hasTournaments && (
              <CreateTournamentDrawer
                seasonId={selectedSeason?.id}
                handle={createHandle}
                triggerClassName={'h-10 px-3.5'}
              />
            )}
          </div>
        }
      />

      {isError && (
        <p className={'text-destructive text-sm'}>
          {'Não foi possível carregar os torneios.'}
        </p>
      )}

      {isPending && (
        <div className={GRID_CLASS}>
          {Array.from({ length: SKELETON_COUNT }, (_, index) => (
            <Skeleton
              // biome-ignore lint/suspicious/noArrayIndexKey: fixed-size placeholder list, order never changes
              key={index}
              className={'h-44 w-full rounded-2xl'}
            />
          ))}
        </div>
      )}

      {!hasTournaments && !isError && (
        <TournamentsEmptyState
          seasonId={selectedSeason?.id}
          handle={createHandle}
        />
      )}

      {hasTournaments && !isError && (
        <>
          <FeaturedTournament
            tournament={featured}
            otherOngoing={otherOngoing}
            isPending={isPending}
          />

          <Tabs
            value={statusFilter}
            onValueChange={setStatusFilter}
            className={'contents'}
          >
            <TabsList
              variant={'chips'}
              aria-label={'Filtrar torneios por situação'}
              className={'flex-wrap'}
            >
              {filterOptions.map((option) => (
                <TabsTab key={option.value} value={option.value}>
                  {option.label}
                  <TabsTabCount>{option.count}</TabsTabCount>
                </TabsTab>
              ))}
            </TabsList>

            <TabsPanel value={statusFilter} className={'flex flex-col gap-6'}>
              {sections.length === 0 && (
                <p className={'text-muted-foreground text-sm'}>
                  {'Nenhum torneio nesta situação.'}
                </p>
              )}

              {sections.map((section) => (
                <section
                  key={section.status}
                  className={'flex flex-col gap-3.5'}
                >
                  <SectionHeading
                    title={section.title}
                    count={section.tournaments.length}
                  />

                  <div className={GRID_CLASS}>
                    {section.tournaments.map((tournament) => (
                      <TournamentCard.Root
                        key={tournament.id}
                        tournament={tournament}
                        className={
                          'hover:border-border-strong hover:bg-surface-raised/40'
                        }
                      >
                        <TournamentCard.Header
                          className={'gap-3.5 py-4.5 pr-2 pl-4.5'}
                        >
                          <TournamentCard.Icon className={'size-12'} />
                          <TournamentCard.Title nameClassName={'text-[17px]'} />
                          <TournamentCard.Actions>
                            <TournamentActionsMenu tournament={tournament} />
                          </TournamentCard.Actions>
                        </TournamentCard.Header>

                        <LiveProgress
                          tournament={tournament}
                          standing={tournament.myStanding ?? undefined}
                        />

                        <TournamentCard.Footer className={'px-4.5'} />
                      </TournamentCard.Root>
                    ))}
                  </div>
                </section>
              ))}
            </TabsPanel>
          </Tabs>
        </>
      )}
    </>
  );
};
