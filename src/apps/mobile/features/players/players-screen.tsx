import { StarIcon } from 'lucide-react';
import { FilterChips, SearchInput } from '@/components';
import { Button, createSheetHandle, Skeleton } from '@/components/ui';
import type { PlayerListItem } from '@/features/admin/players';
import { cn, formatNumber, pluralize } from '@/lib';
import {
  ActiveFilterChips,
  SECTOR_FILTER_OPTIONS,
} from '@/shared/features/players';
import { useHeaderAction } from '@/shared/layout';
import {
  InfiniteScrollSentinel,
  PlayerActionsSheet,
  PlayerCard,
  PlayersFilterSheet,
} from './components';
import { useMobilePlayersScreen } from './hooks';

const SKELETON_COUNT = 6;

const filtersHandle = createSheetHandle();
const actionsHandle = createSheetHandle<PlayerListItem>();

const openFilters = () => filtersHandle.open(null);
const openActions = (player: PlayerListItem) =>
  actionsHandle.openWithPayload(player);

export const PlayersScreen = () => {
  const {
    name,
    favoritesOnly,
    toggleFavoritesOnly,
    sectorFilter,
    setSectorFilter,
    players,
    total,
    draftName,
    setDraftName,
    advancedFilters,
    activeAdvancedFilterCount,
    applyAdvancedFilters,
    clearAdvancedFilters,
    isPending,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useMobilePlayersScreen();

  useHeaderAction({
    label: 'Filtros',
    icon: 'filter',
    onClick: openFilters,
    badge: activeAdvancedFilterCount,
  });

  const isSectorFilter = sectorFilter !== 'all' && sectorFilter !== 'custom';

  return (
    <>
      <PlayersFilterSheet
        handle={filtersHandle}
        name={name}
        filters={advancedFilters}
        onApply={applyAdvancedFilters}
        onClear={clearAdvancedFilters}
      />
      <PlayerActionsSheet handle={actionsHandle} />

      <div className={'flex flex-col gap-3'}>
        <div className={'flex items-center gap-2'}>
          <SearchInput
            value={draftName}
            onChange={setDraftName}
            placeholder={'Buscar por nome…'}
            className={
              'min-w-0 max-w-none flex-1 [&_input]:h-11 [&_input]:rounded-xl [&_input]:bg-background/60 [&_input]:text-[15px]'
            }
          />
          <Button
            variant={'outline'}
            aria-label={'Só favoritos'}
            aria-pressed={favoritesOnly}
            onClick={toggleFavoritesOnly}
            className={cn(
              'size-11 shrink-0 px-0',
              favoritesOnly && 'border-value/40 bg-value/10 hover:bg-value/15',
            )}
          >
            <StarIcon
              className={cn(
                'size-5',
                favoritesOnly
                  ? 'fill-value text-value'
                  : 'text-muted-foreground',
              )}
            />
          </Button>
        </div>

        <FilterChips
          size={'lg'}
          ariaLabel={'Filtrar jogadores por setor'}
          value={sectorFilter}
          onChange={setSectorFilter}
          options={SECTOR_FILTER_OPTIONS}
          className={'-mx-4 px-4'}
        />

        <div className={'flex min-h-7 items-center gap-2'}>
          <div className={'min-w-0 flex-1'}>
            <ActiveFilterChips
              filters={advancedFilters}
              onApply={applyAdvancedFilters}
              hidePositions={isSectorFilter}
            />
          </div>
          {total !== undefined && (
            <span
              className={
                'shrink-0 font-mono text-muted-foreground text-xs tabular-nums'
              }
            >
              {formatNumber(total)}{' '}
              {favoritesOnly
                ? pluralize(total, 'favorito', 'favoritos')
                : pluralize(total, 'jogador', 'jogadores')}
            </span>
          )}
        </div>
      </div>

      {isError && (
        <p className={'text-destructive text-sm'}>
          {'Não foi possível carregar os jogadores.'}
        </p>
      )}

      {isPending ? (
        <div className={'flex flex-col gap-2.5'}>
          {Array.from({ length: SKELETON_COUNT }, (_, index) => (
            <Skeleton
              // biome-ignore lint/suspicious/noArrayIndexKey: fixed-size placeholder list, order never changes
              key={index}
              className={'h-32 w-full rounded-2xl'}
            />
          ))}
        </div>
      ) : players.length === 0 ? (
        <p className={'text-muted-foreground text-sm'}>
          {favoritesOnly
            ? 'Nenhum jogador favoritado encontrado.'
            : 'Nenhum jogador encontrado.'}
        </p>
      ) : (
        <div className={'flex flex-col gap-2.5'}>
          {players.map((player) => (
            <PlayerCard
              key={player.id}
              player={player}
              onOpenActions={openActions}
            />
          ))}

          {isFetchingNextPage && (
            <Skeleton className={'h-32 w-full rounded-2xl'} />
          )}

          <InfiniteScrollSentinel
            onIntersect={fetchNextPage}
            disabled={!hasNextPage || isFetchingNextPage}
          />
        </div>
      )}
    </>
  );
};
