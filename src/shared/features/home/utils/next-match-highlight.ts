import type { DashboardTeam, DashboardUpcomingMatch } from '../types';

export const getMatchSides = (
  team: DashboardTeam,
  match: DashboardUpcomingMatch,
) =>
  match.isHome
    ? { home: team, away: match.opponent }
    : { home: match.opponent, away: team };
