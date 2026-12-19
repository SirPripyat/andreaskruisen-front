import { SectionTitle } from '@/apps/mobile/components';
import { SearchInput } from '@/components';
import { createSheetHandle, Skeleton } from '@/components/ui';
import { formatNumber } from '@/lib';
import { useHeaderAction } from '@/shared/layout';
import {
  ClubCard,
  ClubsFilterSheet,
  InfiniteScrollSentinel,
} from './components';
import { useMobileClubsScreen } from './hooks';

const SKELETON_COUNT = 6;

const filtersHandle = createSheetHandle();

const openFilters = () => filtersHandle.open(null);

export const ClubsScreen = () => {
  const {
    name,
    clubs,
    total,
    draftName,
    setDraftName,
    leagueId,
    leagues,
    sortBy,
    sortOrder,
    activeFilterCount,
    applyFilters,
    clearFilters,
    isPending,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useMobileClubsScreen();

  useHeaderAction({
    label: 'Filtros',
    icon: 'filter',
    onClick: openFilters,
    badge: activeFilterCount,
  });

  return (
    <>
      <ClubsFilterSheet
        handle={filtersHandle}
        name={name}
        leagueId={leagueId}
        leagues={leagues}
        sortBy={sortBy}
        sortOrder={sortOrder}
        onApply={applyFilters}
        onClear={clearFilters}
      />

      <SearchInput
        value={draftName}
        onChange={setDraftName}
        placeholder={'Buscar time…'}
        className={
          'max-w-none [&_input]:h-11 [&_input]:rounded-xl [&_input]:bg-background/60 [&_input]:text-[15px]'
        }
      />

      {isError && (
        <p className={'text-destructive text-sm'}>
          {'Não foi possível carregar os times.'}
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
      ) : clubs.length === 0 ? (
        <p className={'text-muted-foreground text-sm'}>
          {'Nenhum time encontrado.'}
        </p>
      ) : (
        <section className={'flex flex-col gap-2.5'}>
          <SectionTitle
            title={'Todos os times'}
            count={total === undefined ? undefined : formatNumber(total)}
          />

          {clubs.map((club) => (
            <ClubCard key={club.id} club={club} />
          ))}

          {isFetchingNextPage && (
            <Skeleton className={'h-30 w-full rounded-2xl'} />
          )}

          <InfiniteScrollSentinel
            onIntersect={fetchNextPage}
            disabled={!hasNextPage || isFetchingNextPage}
          />
        </section>
      )}
    </>
  );
};
