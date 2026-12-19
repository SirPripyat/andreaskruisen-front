import { parseAsString, parseAsStringEnum, useQueryStates } from 'nuqs';
import { type League, useAllLeagues } from '@/features/admin/leagues';
import { useSelectedSeason } from '@/features/admin/seasons';
import { type ClubSortField, useClubsInfinite } from '@/features/season/clubs';
import { useDebouncedSearch, useUrlSorting } from '@/hooks';
import { formatNumber, pluralize, type SortOrder } from '@/lib';
import { useUserStore } from '@/stores';
import type { ClubsView } from '../components';

const PAGE_SIZE = 12;

const sortByParser = parseAsStringEnum<ClubSortField>([
  'name',
  'averageOverallRating',
  'averageDefenseRating',
  'averageMidfieldRating',
  'averageAttackRating',
]).withDefault('averageOverallRating');

export const useDesktopClubsScreen = () => {
  const [{ name, leagueId, sortBy, sortOrder, view }, setFilters] =
    useQueryStates({
      name: parseAsString.withDefault(''),
      leagueId: parseAsString.withDefault(''),
      sortBy: sortByParser,
      sortOrder: parseAsStringEnum<SortOrder>(['asc', 'desc']).withDefault(
        'desc',
      ),
      view: parseAsStringEnum<ClubsView>(['grid', 'table']).withDefault('grid'),
    });

  const [draftName, setDraftName] = useDebouncedSearch(name, (value) => {
    setFilters({ name: value || null });
  });

  const { data: leagues } = useAllLeagues();
  const { selectedSeason } = useSelectedSeason();
  const { user } = useUserStore();

  const {
    data,
    isPending,
    isError,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useClubsInfinite({
    name: name || undefined,
    leagueId: leagueId || undefined,
    pageSize: PAGE_SIZE,
    sortBy,
    sortOrder,
  });

  const setSort = (next: { sortBy: ClubSortField; sortOrder: SortOrder }) =>
    setFilters(next);

  const { sorting, onSortingChange } = useUrlSorting({
    sortBy,
    sortOrder,
    onSortingChange: setSort,
  });

  const clubs = data?.pages.flatMap((page) => page.data) ?? [];
  const total = data?.pages[0]?.total;

  const selectedLeague = leagues?.find((league) => league.id === leagueId);

  const kicker = [
    selectedSeason?.name && `Temporada ${selectedSeason.name}`,
    total !== undefined &&
      `${formatNumber(total)} ${pluralize(total, 'time', 'times')}`,
    selectedLeague?.name,
  ]
    .filter(Boolean)
    .join(' · ');

  const myTeamId = user?.teamId ?? null;

  const isMine = (clubId: string) => Boolean(myTeamId) && clubId === myTeamId;

  const setLeague = (league: League | null) =>
    setFilters({ leagueId: league?.id ?? null });

  const setView = (next: ClubsView) => setFilters({ view: next });

  return {
    clubs,
    total,
    kicker,
    isMine,
    myTeamId,
    sectionTitle: selectedLeague?.name ?? 'Todos os times',
    draftName,
    setDraftName,
    leagues: leagues ?? [],
    selectedLeague: selectedLeague ?? null,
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
  };
};
