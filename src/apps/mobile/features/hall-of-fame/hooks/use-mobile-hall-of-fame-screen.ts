import { parseAsStringEnum, useQueryState } from 'nuqs';
import { useMemo } from 'react';
import { useMe } from '@/features/auth';
import { useHallOfFame } from '@/features/season/hall-of-fame';
import {
  getLeaderRanks,
  TOURNAMENT_FORMATS,
  type TournamentFormat,
} from '@/features/season/tournaments';
import { useDebouncedValue } from '@/hooks';
import { ALL_TEAMS, useGoalLeadersList } from '@/shared/features/tournaments';
import { HALL_OF_FAME_METRICS, type HallOfFameMetric } from '../utils';

const PODIUM_SIZE = 3;

export const useMobileHallOfFameScreen = () => {
  const { data: me } = useMe();
  const [format, setFormat] = useQueryState(
    'format',
    parseAsStringEnum<TournamentFormat>([...TOURNAMENT_FORMATS]).withDefault(
      TOURNAMENT_FORMATS[0],
    ),
  );
  const [metric, setMetric] = useQueryState(
    'metric',
    parseAsStringEnum<HallOfFameMetric>(
      HALL_OF_FAME_METRICS.map((item) => item.value),
    ).withDefault('scorers'),
  );

  const { data, isPending, isError, error } = useHallOfFame(format);

  const leaders = useMemo(
    () => (metric === 'scorers' ? data?.topScorers : data?.topAssists) ?? [],
    [data, metric],
  );

  const {
    search,
    setSearch,
    teamFilter,
    setTeamFilter,
    teams,
    filteredLeaders,
  } = useGoalLeadersList(leaders);

  // Mesmo atraso do filtro do hook, pra lista não piscar com o pódio inteiro
  // enquanto a busca ainda não aplicou.
  const debouncedSearch = useDebouncedValue(search, 400);
  const isFiltering =
    Boolean(debouncedSearch.trim()) || teamFilter !== ALL_TEAMS;

  const ranks = useMemo(() => getLeaderRanks(leaders), [leaders]);

  // Os times mudam de um campeonato/métrica pro outro: filtro de time não
  // sobrevive à troca.
  const changeFormat = (value: TournamentFormat) => {
    setFormat(value);
    setTeamFilter(ALL_TEAMS);
  };

  const changeMetric = (value: HallOfFameMetric) => {
    setMetric(value);
    setTeamFilter(ALL_TEAMS);
  };

  return {
    format,
    changeFormat,
    metric,
    changeMetric,
    isPending,
    isError,
    error,
    leaders,
    champion: leaders[0],
    podium: leaders.slice(1, PODIUM_SIZE),
    ranking: isFiltering ? filteredLeaders : leaders.slice(PODIUM_SIZE),
    ranks,
    maxCount: leaders[0]?.count ?? 0,
    isFiltering,
    search,
    setSearch,
    teamFilter,
    setTeamFilter,
    teams,
    myTeamId: me?.teamId,
  };
};
