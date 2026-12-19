import type { DashboardUpcomingMatch } from '../types';

export const describeMatchStage = (match: DashboardUpcomingMatch) =>
  [match.tournamentName, match.phaseName].filter(Boolean).join(' · ');

export const describeShortMatchStage = (match: DashboardUpcomingMatch) =>
  match.round === null
    ? match.phaseName.slice(0, 3).toUpperCase()
    : `R${match.round}`;
