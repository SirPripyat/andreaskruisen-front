import { SectionTitle, useHeaderAction } from '@/apps/mobile/components';
import { FilterChips } from '@/components';
import { createSheetHandle, Skeleton } from '@/components/ui';
import type { Tournament } from '@/features/season/tournaments';
import {
  CreateTournamentWizard,
  TournamentActionsSheet,
  TournamentCard,
  TournamentsEmptyState,
} from './components';
import { useMobileTournamentsScreen } from './hooks';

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
  } = useMobileTournamentsScreen();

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
        <>
          <FilterChips
            size={'lg'}
            ariaLabel={'Filtrar torneios por situação'}
            value={statusFilter}
            onChange={setStatusFilter}
            options={filterOptions}
            className={'-mx-4 px-4'}
          />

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
                <TournamentCard
                  key={tournament.id}
                  tournament={tournament}
                  onOpenActions={openActions}
                />
              ))}
            </section>
          ))}
        </>
      )}
    </>
  );
};
