import type { DashboardUpcomingMatch } from '../types';

export type MatchVenue = 'home' | 'away';

const MATCH_VENUE_LABEL: Record<MatchVenue, string> = {
  home: 'Casa',
  away: 'Fora',
};

export const getMatchVenue = (match: DashboardUpcomingMatch): MatchVenue =>
  match.isHome ? 'home' : 'away';

export const getMatchVenueLabel = (match: DashboardUpcomingMatch) =>
  MATCH_VENUE_LABEL[getMatchVenue(match)];
