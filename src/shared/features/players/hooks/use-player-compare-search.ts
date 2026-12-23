import { useState } from 'react';
import type { PlayerPosition } from '@/features/admin/players';
import { useSimilarPlayers } from '@/features/season/players';
import { useDebouncedValue } from '@/hooks';
import { useSeasonPlayers } from './use-players';

const SIMILAR_LIMIT = 5;
const RESULTS_LIMIT = 8;

export type PlayerCompareOption = {
  id: string;
  name: string;
  photoUrl: string;
  position: string | null;
  teamName: string;
  overall: number | null;
  isCompared: boolean;
};

export type PlayerCompareOptionGroup = {
  value: string;
  label: string;
  items: PlayerCompareOption[];
};

type PlayerOptionSource = {
  id: string;
  name: string;
  photoUrl: string;
  positions: PlayerPosition[];
  team: { name: string };
  latestRating: { overallRating: number } | null;
};

type UsePlayerCompareSearchParams = {
  // Primeiro jogador da comparação: base dos "Semelhantes".
  reference: { id: string; name: string } | null;
  comparedIds: string[];
};

const normalize = (value: string) =>
  value
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase();

// Sem busca: semelhantes ao jogador A + favoritos. Com busca: semelhantes
// que batem com o nome + resultados da busca.
export const usePlayerCompareSearch = ({
  reference,
  comparedIds,
}: UsePlayerCompareSearchParams) => {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebouncedValue(query.trim(), 300);

  const { data: similar } = useSimilarPlayers(reference?.id, SIMILAR_LIMIT);
  const { data: list, isFetching } = useSeasonPlayers({
    page: 1,
    pageSize: RESULTS_LIMIT,
    sortBy: 'overallRating',
    sortOrder: 'desc',
    ...(debouncedQuery ? { name: debouncedQuery } : { favoritesOnly: true }),
  });

  const toOption = (player: PlayerOptionSource): PlayerCompareOption => ({
    id: player.id,
    name: player.name,
    photoUrl: player.photoUrl,
    position:
      (
        player.positions.find(({ isPrimary }) => isPrimary) ??
        player.positions[0]
      )?.position ?? null,
    teamName: player.team.name,
    overall: player.latestRating
      ? Math.round(player.latestRating.overallRating)
      : null,
    isCompared: comparedIds.includes(player.id),
  });

  const similarOptions = (reference ? (similar?.results ?? []) : [])
    .filter((player) => normalize(player.name).includes(normalize(query)))
    .map(toOption);
  const similarIds = new Set(similarOptions.map(({ id }) => id));
  const listOptions = (list?.data ?? [])
    .filter((player) => !similarIds.has(player.id))
    .map(toOption);

  const groups: PlayerCompareOptionGroup[] = [
    {
      value: 'similar',
      label: `Semelhantes a ${reference?.name ?? ''}`,
      items: similarOptions,
    },
    {
      value: 'list',
      label: debouncedQuery
        ? `Resultados para “${debouncedQuery}”`
        : 'Favoritos',
      items: listOptions,
    },
  ].filter((group) => group.items.length > 0);

  return {
    query,
    setQuery,
    groups,
    isSearching: isFetching || query.trim() !== debouncedQuery,
  };
};
