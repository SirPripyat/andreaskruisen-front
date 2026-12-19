import type { NextMatchSummary } from '@/features/season/tournaments';

export const describeMatchStage = (match: NextMatchSummary) =>
  [
    match.phaseName,
    match.groupLabel ? `Grupo ${match.groupLabel}` : null,
    match.round === null ? null : `Rodada ${match.round}`,
  ]
    .filter(Boolean)
    .join(' · ');
