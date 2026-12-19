import { useSelectedSeason } from '@/features/admin/seasons';
import { useTournaments } from '@/features/season/tournaments';
import { useTournamentStatusSections } from './use-tournament-status-sections';

export const useTournamentsScreen = () => {
  const { selectedSeason, isPending: isSeasonPending } = useSelectedSeason();
  const { data: tournaments, isPending, isError } = useTournaments();

  return {
    selectedSeason,
    tournaments,
    isPending: isSeasonPending || isPending,
    isError,
    ...useTournamentStatusSections(tournaments),
  };
};
