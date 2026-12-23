import { useQuery } from '@tanstack/react-query';
import { useDebouncedValue } from '@/hooks';
import { queryKeys } from '@/lib';
import { searchMvpCandidates } from '../api';

// Busca do seletor da vaga dos técnicos (fora do top 5, na ordem do índice).
export const useMvpCandidateSearch = (
  tournamentId: string,
  search: string,
  enabled: boolean,
) => {
  const debouncedSearch = useDebouncedValue(search.trim(), 300);

  return useQuery({
    queryKey: queryKeys.tournaments.mvpCandidates(
      tournamentId,
      debouncedSearch,
    ),
    queryFn: () => searchMvpCandidates(tournamentId, debouncedSearch),
    enabled,
    placeholderData: (previousData) => previousData,
  });
};
