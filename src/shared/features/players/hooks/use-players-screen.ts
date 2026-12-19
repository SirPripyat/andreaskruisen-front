import {
  parseAsBoolean,
  parseAsInteger,
  parseAsString,
  parseAsStringEnum,
  useQueryStates,
} from 'nuqs';
import type {
  PlayerSortField,
  PlayersAdvancedFilters,
} from '@/features/admin/players';
import { useDebouncedSearch, useUrlSorting } from '@/hooks';
import { nullsToUndefined, type SortOrder } from '@/lib';
import {
  getSectorFilter,
  getSectorPositions,
  type SectorFilterValue,
} from '../utils';
import { ADVANCED_FILTER_PARSERS } from './advanced-filter-parsers';
import { useSeasonPlayers } from './use-players';

const PAGE_SIZE = 10;

export const useSeasonPlayersScreen = () => {
  const [
    { name, page, sortBy, sortOrder, favorites, ...advancedFilters },
    setFilters,
  ] = useQueryStates({
    name: parseAsString.withDefault(''),
    favorites: parseAsBoolean.withDefault(false),
    page: parseAsInteger.withDefault(1),
    sortBy: parseAsStringEnum<PlayerSortField>([
      'name',
      'overallRating',
    ]).withDefault('overallRating'),
    sortOrder: parseAsStringEnum<SortOrder>(['asc', 'desc']).withDefault(
      'desc',
    ),
    ...ADVANCED_FILTER_PARSERS,
  });

  const [draftName, setDraftName] = useDebouncedSearch(name, (value) => {
    setFilters({ name: value || null, page: 1 });
  });

  const { data, isPending, isError, error } = useSeasonPlayers({
    name: name || undefined,
    page,
    pageSize: PAGE_SIZE,
    sortBy,
    sortOrder,
    favoritesOnly: favorites || undefined,
    ...nullsToUndefined(advancedFilters),
  });

  const players = data?.data ?? [];

  const { sorting, onSortingChange } = useUrlSorting({
    sortBy,
    sortOrder,
    onSortingChange: ({ sortBy, sortOrder }) =>
      setFilters({ sortBy, sortOrder, page: 1 }),
  });

  const activeAdvancedFilterCount = Object.values(advancedFilters).filter(
    (value) => value !== null && (!Array.isArray(value) || value.length > 0),
  ).length;

  const hasActiveFilters =
    Boolean(name) || favorites || activeAdvancedFilterCount > 0;

  const clearFilters = () => {
    setDraftName('');
    setFilters({
      name: null,
      favorites: null,
      ...Object.fromEntries(
        Object.keys(ADVANCED_FILTER_PARSERS).map((key) => [key, null]),
      ),
      page: 1,
    });
  };

  const applyAdvancedFilters = (values: PlayersAdvancedFilters) => {
    setFilters({
      ...Object.fromEntries(
        Object.keys(ADVANCED_FILTER_PARSERS).map((key) => [key, null]),
      ),
      ...values,
      page: 1,
    });
  };

  const clearAdvancedFilters = () => {
    setFilters({
      ...Object.fromEntries(
        Object.keys(ADVANCED_FILTER_PARSERS).map((key) => [key, null]),
      ),
      page: 1,
    });
  };

  const query = nullsToUndefined(advancedFilters);

  const toggleFavoritesOnly = () =>
    setFilters({ favorites: favorites ? null : true, page: 1 });

  const sectorFilter = getSectorFilter(query.positions ?? []);

  const setSectorFilter = (value: SectorFilterValue) => {
    if (value === 'custom') return;
    setFilters({
      positions: value === 'all' ? null : getSectorPositions(value),
      page: 1,
    });
  };

  return {
    players,
    favoritesOnly: favorites,
    toggleFavoritesOnly,
    sectorFilter,
    setSectorFilter,
    sorting,
    onSortingChange,
    setFilters,
    draftName,
    setDraftName,
    advancedFilters: query,
    activeAdvancedFilterCount,
    hasActiveFilters,
    clearFilters,
    applyAdvancedFilters,
    clearAdvancedFilters,
    isPending,
    isError,
    error,
    data,
  };
};
