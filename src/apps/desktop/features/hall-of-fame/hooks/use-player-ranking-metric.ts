import { parseAsStringEnum, useQueryState } from 'nuqs';

export const RANKING_METRICS = ['scorers', 'assists', 'contributions'] as const;

export type RankingMetric = (typeof RANKING_METRICS)[number];

// Na URL (?metric=) pra aba do ranking sobreviver a reload e dar pra linkar.
export const usePlayerRankingMetric = () =>
  useQueryState(
    'metric',
    parseAsStringEnum<RankingMetric>([...RANKING_METRICS]).withDefault(
      RANKING_METRICS[0],
    ),
  );
