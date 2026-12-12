import { useMemo, useState } from 'react';
import { useSelectedSeason } from '@/features/admin/seasons';
import { useTournaments } from '@/features/season/tournaments';
import {
  getTournamentStatus,
  TOURNAMENT_STATUS_FILTERS,
  TOURNAMENT_STATUS_SECTIONS,
  type TournamentStatusFilterValue,
} from '../utils';

export const useMobileTournamentsScreen = () => {
  const { selectedSeason, isPending: isSeasonPending } = useSelectedSeason();
  const { data: tournaments, isPending, isError } = useTournaments();

  const [statusFilter, setStatusFilter] =
    useState<TournamentStatusFilterValue>('all');

  const allTournaments = useMemo(() => tournaments ?? [], [tournaments]);

  const filterOptions = useMemo(
    () =>
      TOURNAMENT_STATUS_FILTERS.map((option) => ({
        ...option,
        count:
          option.value === 'all'
            ? allTournaments.length
            : allTournaments.filter(
                (tournament) =>
                  getTournamentStatus(tournament) === option.value,
              ).length,
      })),
    [allTournaments],
  );

  const sections = useMemo(
    () =>
      TOURNAMENT_STATUS_SECTIONS.filter(
        ({ status }) => statusFilter === 'all' || statusFilter === status,
      )
        .map((section) => ({
          ...section,
          tournaments: allTournaments.filter(
            (tournament) => getTournamentStatus(tournament) === section.status,
          ),
        }))
        .filter((section) => section.tournaments.length > 0),
    [allTournaments, statusFilter],
  );

  return {
    selectedSeason,
    isPending: isSeasonPending || isPending,
    isError,
    hasTournaments: allTournaments.length > 0,
    statusFilter,
    setStatusFilter,
    filterOptions,
    sections,
  };
};
