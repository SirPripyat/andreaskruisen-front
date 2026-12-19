import { EllipsisVerticalIcon } from 'lucide-react';
import { SectionTitle } from '@/apps/mobile/components';
import {
  Button,
  createSheetHandle,
  Skeleton,
  Tabs,
  TabsList,
  TabsPanel,
  TabsTab,
  TabsTabCount,
} from '@/components/ui';
import type { Tournament } from '@/features/season/tournaments';
import {
  TournamentCard,
  useTournamentsScreen,
} from '@/shared/features/tournaments';
import { useHeaderAction } from '@/shared/layout';
import {
  CreateTournamentWizard,
  TournamentActionsSheet,
  TournamentsEmptyState,
} from './components';

const SKELETON_COUNT = 4;

const createHandle = createSheetHandle();
const actionsHandle = createSheetHandle<Tournament>();

const openCreate = () => createHandle.open(null);
const openActions = (tournament: Tournament) =>
  actionsHandle.openWithPayload(tournament);

export const TournamentsScreen = () => {
  const {
    selectedSeason,
    isPending,
    isError,
    hasTournaments,
    statusFilter,
    setStatusFilter,
    filterOptions,
    sections,
  } = useTournamentsScreen();

  const isCreateDisabled = !selectedSeason?.id;

  useHeaderAction({
    label: 'Criar torneio',
    onClick: openCreate,
    disabled: isCreateDisabled,
  });

  return (
    <>
      <CreateTournamentWizard handle={createHandle} />
      <TournamentActionsSheet handle={actionsHandle} />

      {isError && (
        <p className={'text-destructive text-sm'}>
          {'Não foi possível carregar os torneios.'}
        </p>
      )}

      {isPending ? (
        <div className={'flex flex-col gap-2.5'}>
          {Array.from({ length: SKELETON_COUNT }, (_, index) => (
            <Skeleton
              // biome-ignore lint/suspicious/noArrayIndexKey: fixed-size placeholder list, order never changes
              key={index}
              className={'h-30 w-full rounded-2xl'}
            />
          ))}
        </div>
      ) : !hasTournaments && !isError ? (
        <TournamentsEmptyState
          isCreateDisabled={isCreateDisabled}
          onCreate={openCreate}
        />
      ) : (
        <Tabs
          value={statusFilter}
          onValueChange={setStatusFilter}
          className={'contents'}
        >
          <TabsList
            variant={'chips'}
            aria-label={'Filtrar torneios por situação'}
            className={'-mx-4 px-4'}
          >
            {filterOptions.map((option) => (
              <TabsTab key={option.value} value={option.value}>
                {option.label}
                <TabsTabCount>{option.count}</TabsTabCount>
              </TabsTab>
            ))}
          </TabsList>

          {/* Um painel só: a lista é a mesma, filtrada pela aba ativa. */}
          <TabsPanel value={statusFilter} className={'flex flex-col gap-6'}>
            {sections.length === 0 && (
              <p className={'text-muted-foreground text-sm'}>
                {'Nenhum torneio nesta situação.'}
              </p>
            )}

            {sections.map((section) => (
              <section key={section.status} className={'flex flex-col gap-2.5'}>
                <SectionTitle
                  title={section.title}
                  count={section.tournaments.length}
                />

                {section.tournaments.map((tournament) => (
                  <TournamentCard.Root
                    key={tournament.id}
                    tournament={tournament}
                    className={'active:bg-accent/5'}
                  >
                    <TournamentCard.Header className={'py-3.5 pr-1 pl-3.5'}>
                      <TournamentCard.Icon />
                      <TournamentCard.Title />
                      <TournamentCard.Actions>
                        <Button
                          variant={'unstyled'}
                          type={'button'}
                          aria-label={`Ações para ${tournament.name}`}
                          onClick={() => openActions(tournament)}
                          className={
                            'grid size-11 place-items-center rounded-full text-muted-foreground active:bg-muted'
                          }
                        >
                          <EllipsisVerticalIcon className={'size-5'} />
                        </Button>
                      </TournamentCard.Actions>
                    </TournamentCard.Header>

                    <TournamentCard.Footer className={'bg-background/60'} />
                  </TournamentCard.Root>
                ))}
              </section>
            ))}
          </TabsPanel>
        </Tabs>
      )}
    </>
  );
};
