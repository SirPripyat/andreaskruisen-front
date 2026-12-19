import { useQuery } from '@tanstack/react-query';
import type { TournamentFormat } from '@/features/season/tournaments';
import { queryKeys } from '@/lib';
import { getHallOfFame } from '../api';

export const useHallOfFame = (format: TournamentFormat) => {
  return useQuery({
    queryKey: queryKeys.tournaments.hallOfFame(format),
    queryFn: () => getHallOfFame(format),
  });
};
