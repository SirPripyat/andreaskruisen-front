import { getCoreRowModel, useReactTable } from '@tanstack/react-table';
import { StarIcon } from 'lucide-react';
import { SearchInput } from '@/components';
import {
  Button,
  DataTable,
  DataTablePagination,
  Skeleton,
} from '@/components/ui';
import { cn } from '@/lib';
import { ActiveFilterChips } from '@/shared/features/players';
import {
  PlayerCard,
  PlayersFiltersDrawer,
  PlayersViewToggle,
  SectorFilterChips,
} from './components';
import { useDesktopPlayersScreen } from './hooks';

const PAGE_SIZE = 10;

const CARD_GRID_CLASS =
  'grid grid-cols-[repeat(auto-fill,minmax(min(100%,340px),1fr))] gap-4';

export const PlayersScreen = () => {
  const {
    players,
    columns,
    isMine,
    kicker,
    favoritesOnly,
    toggleFavoritesOnly,
    view,
    setView,
    sorting,
    onSortingChange,
    setFilters,
    draftName,
    setDraftName,
    sectorFilter,
    setSectorFilter,
    advancedFilters,
    activeAdvancedFilterCount,
    applyAdvancedFilters,
    clearAdvancedFilters,
    isPending,
    isError,
    error,
    data,
  } = useDesktopPlayersScreen();

  const table = useReactTable({
    data: players,
    columns,
    getRowId: (player) => player.id,
    state: { sorting },
    enableSortingRemoval: false,
    onSortingChange,
    getCoreRowModel: getCoreRowModel(),
  });

  const isSectorFilter = sectorFilter !== 'all' && sectorFilter !== 'custom';

  const emptyMessage = favoritesOnly
    ? 'Nenhum jogador favoritado encontrado.'
    : 'Nenhum jogador encontrado.';

  return (
    <>
      <header className={'flex flex-wrap items-end justify-between gap-4'}>
        <div className={'flex flex-col gap-2'}>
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
            {'Jogadores'}
          </h1>
        </div>

        <Button
          variant={'outline'}
          aria-pressed={favoritesOnly}
          onClick={toggleFavoritesOnly}
          className={cn(
            'h-10 px-3.5',
            favoritesOnly &&
              'border-value/40 bg-value/10 text-value hover:bg-value/15 hover:text-value',
          )}
        >
          <StarIcon className={'fill-value text-value'} />
          {'Favoritos'}
        </Button>
      </header>

      <div className={'flex flex-col gap-3'}>
        <div className={'flex flex-wrap items-center justify-between gap-3'}>
          <div className={'flex flex-wrap items-center gap-3'}>
            <SearchInput
              value={draftName}
              onChange={setDraftName}
              placeholder={'Buscar por nome…'}
              className={
                'w-75 max-w-none [&_input]:h-10 [&_input]:rounded-full [&_input]:pl-9'
              }
            />
            <SectorFilterChips
              value={sectorFilter}
              onChange={setSectorFilter}
            />
          </div>

          <div className={'flex flex-wrap items-center gap-2'}>
            <PlayersViewToggle value={view} onChange={setView} />
            <PlayersFiltersDrawer
              filters={advancedFilters}
              activeFilterCount={activeAdvancedFilterCount}
              onApply={applyAdvancedFilters}
              onClear={clearAdvancedFilters}
            />
          </div>
        </div>

        <ActiveFilterChips
          filters={advancedFilters}
          onApply={applyAdvancedFilters}
          hidePositions={isSectorFilter}
        />
      </div>

      {view === 'list' ? (
        <DataTable
          table={table}
          isPending={isPending}
          isError={isError}
          error={error}
          errorMessage={'Não foi possível carregar os jogadores.'}
          emptyMessage={emptyMessage}
          skeletonRowCount={PAGE_SIZE}
          getRowClassName={(player) =>
            isMine(player.team.id)
              ? 'bg-accent/5 hover:bg-accent/10'
              : undefined
          }
        />
      ) : (
        <>
          {isError && (
            <p className={'text-destructive text-sm'}>
              {'Não foi possível carregar os jogadores.'}
            </p>
          )}

          {isPending ? (
            <div className={CARD_GRID_CLASS}>
              {Array.from({ length: PAGE_SIZE }, (_, index) => (
                <Skeleton
                  // biome-ignore lint/suspicious/noArrayIndexKey: fixed-size placeholder list, order never changes
                  key={index}
                  className={'h-36 w-full rounded-2xl'}
                />
              ))}
            </div>
          ) : players.length === 0 && !isError ? (
            <p className={'text-muted-foreground text-sm'}>{emptyMessage}</p>
          ) : (
            <div className={CARD_GRID_CLASS}>
              {players.map((player) => (
                <PlayerCard
                  key={player.id}
                  player={player}
                  isMine={isMine(player.team.id)}
                />
              ))}
            </div>
          )}
        </>
      )}

      {data && (
        <DataTablePagination
          page={data.page}
          totalPages={data.totalPages}
          onPageChange={(nextPage) => setFilters({ page: nextPage })}
        />
      )}
    </>
  );
};
