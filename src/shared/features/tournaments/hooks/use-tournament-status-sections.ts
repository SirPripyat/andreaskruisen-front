import { parseAsStringEnum, useQueryStates } from 'nuqs';
import type { Tournament } from '@/features/season/tournaments';
import {
  getTournamentStatus,
  TOURNAMENT_STATUS_FILTERS,
  TOURNAMENT_STATUS_SECTIONS,
  type TournamentStatusFilterValue,
} from '@/features/season/tournaments';

export const useTournamentStatusSections = <T extends Tournament>(
  tournaments?: T[],
) => {
  const [{ status: statusFilter }, setFilters] = useQueryStates({
    status: parseAsStringEnum<TournamentStatusFilterValue>(
      TOURNAMENT_STATUS_FILTERS.map(({ value }) => value),
    ).withDefault('all'),
  });

  const setStatusFilter = (value: TournamentStatusFilterValue) =>
    setFilters({ status: value });

  const allTournaments = tournaments ?? [];

  const filterOptions = TOURNAMENT_STATUS_FILTERS.map((option) => ({
    ...option,
    count:
      option.value === 'all'
        ? allTournaments.length
        : allTournaments.filter(
            (tournament) => getTournamentStatus(tournament) === option.value,
          ).length,
  }));

  const sections = TOURNAMENT_STATUS_SECTIONS.filter(
    ({ status }) => statusFilter === 'all' || statusFilter === status,
  )
    .map((section) => ({
      ...section,
      tournaments: allTournaments.filter(
        (tournament) => getTournamentStatus(tournament) === section.status,
      ),
    }))
    .filter((section) => section.tournaments.length > 0);

  return {
    hasTournaments: allTournaments.length > 0,
    totalCount: allTournaments.length,
    statusFilter,
    setStatusFilter,
    filterOptions,
    sections,
  };
};
