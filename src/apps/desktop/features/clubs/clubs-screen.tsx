import { getCoreRowModel, useReactTable } from '@tanstack/react-table';
import { useMemo } from 'react';
import { SearchInput, SectionHeading } from '@/components';
import { Button, DataTable, Skeleton } from '@/components/ui';
import { formatNumber } from '@/lib';
import {
  ClubCard,
  ClubsSortMenu,
  ClubsViewToggle,
  getClubsColumns,
  LeagueCombobox,
} from './components';
import { useDesktopClubsScreen } from './hooks';

const SKELETON_COUNT = 12;

const CARD_GRID_CLASS =
  'grid grid-cols-[repeat(auto-fill,minmax(min(100%,340px),1fr))] gap-4';

export const ClubsScreen = () => {
  const {
    clubs,
    total,
    kicker,
    isMine,
    myTeamId,
    sectionTitle,
    draftName,
    setDraftName,
    leagues,
    selectedLeague,
    setLeague,
    sortBy,
    sortOrder,
    setSort,
    sorting,
    onSortingChange,
    view,
    setView,
    isPending,
    isError,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useDesktopClubsScreen();

  const columns = useMemo(() => getClubsColumns(myTeamId), [myTeamId]);

  const table = useReactTable({
    data: clubs,
    columns,
    getRowId: (club) => club.id,
    state: { sorting },
    manualSorting: true,
    enableSortingRemoval: false,
    onSortingChange,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <>
      <header className={'flex flex-col gap-2'}>
        <span
          className={
            'min-h-4 font-mono font-semibold text-[11px] text-muted-foreground uppercase tracking-[0.12em]'
          }
        >
          {kicker}
        </span>
        <h1
          className={
            'font-black font-display text-[56px] uppercase leading-[0.9]'
          }
        >
          {'Times'}
        </h1>
      </header>

      <div className={'flex flex-wrap items-center gap-2'}>
        <SearchInput
          value={draftName}
          onChange={setDraftName}
          placeholder={'Buscar time…'}
          className={
            'max-w-105 flex-[1_1_280px] [&_input]:h-10 [&_input]:rounded-full [&_input]:bg-background/60 [&_input]:pl-9'
          }
        />
        <LeagueCombobox
          leagues={leagues}
          value={selectedLeague}
          onValueChange={setLeague}
          className={'w-60'}
        />
        <span className={'flex-1'} />
        <ClubsSortMenu
          sortBy={sortBy}
          sortOrder={sortOrder}
          onChange={setSort}
        />
        <ClubsViewToggle value={view} onChange={setView} />
      </div>

      <section className={'flex flex-col gap-3.5'}>
        <SectionHeading
          title={sectionTitle}
          count={total !== undefined ? formatNumber(total) : undefined}
        />

        {view === 'table' ? (
          <DataTable
            table={table}
            isPending={isPending}
            isError={isError}
            error={error}
            errorMessage={'Não foi possível carregar os times.'}
            emptyMessage={'Nenhum time encontrado.'}
            skeletonRowCount={SKELETON_COUNT}
            getRowClassName={(club) =>
              isMine(club.id) ? 'bg-accent/5 hover:bg-accent/10' : undefined
            }
          />
        ) : (
          <>
            {isError && (
              <p className={'text-destructive text-sm'}>
                {'Não foi possível carregar os times.'}
              </p>
            )}

            {isPending ? (
              <div className={CARD_GRID_CLASS}>
                {Array.from({ length: SKELETON_COUNT }, (_, index) => (
                  <Skeleton
                    // biome-ignore lint/suspicious/noArrayIndexKey: fixed-size placeholder list, order never changes
                    key={index}
                    className={'h-36 w-full rounded-2xl'}
                  />
                ))}
              </div>
            ) : clubs.length === 0 && !isError ? (
              <p className={'text-muted-foreground text-sm'}>
                {'Nenhum time encontrado.'}
              </p>
            ) : (
              <div className={CARD_GRID_CLASS}>
                {clubs.map((club) => (
                  <ClubCard
                    key={club.id}
                    club={club}
                    isMine={isMine(club.id)}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </section>

      {total !== undefined && clubs.length > 0 && (
        <div className={'flex flex-col items-center gap-2.5'}>
          <span className={'font-mono text-muted-foreground text-xs'}>
            {`Mostrando ${formatNumber(clubs.length)} de ${formatNumber(total)}`}
          </span>
          {hasNextPage && (
            <Button
              variant={'outline'}
              className={'h-11 rounded-full px-5 font-semibold'}
              disabled={isFetchingNextPage}
              onClick={() => fetchNextPage()}
            >
              {isFetchingNextPage ? 'Carregando…' : 'Carregar mais times'}
            </Button>
          )}
        </div>
      )}
    </>
  );
};
