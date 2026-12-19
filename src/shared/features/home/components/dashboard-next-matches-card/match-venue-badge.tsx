import { cn } from '@/lib';
import type { DashboardUpcomingMatch } from '../../types';
import {
  getMatchVenue,
  getMatchVenueLabel,
  type MatchVenue,
} from '../../utils';

type MatchVenueBadgeProps = {
  match: DashboardUpcomingMatch;
};

const VENUE_BADGE_CLASS: Record<MatchVenue, string> = {
  home: 'bg-foreground text-background',
  away: 'border border-border-strong',
};

export const MatchVenueBadge = ({ match }: MatchVenueBadgeProps) => (
  <span
    className={cn(
      'shrink-0 rounded-full px-2.5 py-0.5 font-semibold text-[11px]',
      VENUE_BADGE_CLASS[getMatchVenue(match)],
    )}
  >
    {getMatchVenueLabel(match)}
  </span>
);
