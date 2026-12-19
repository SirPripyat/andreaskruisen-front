import { TeamCrest } from '@/components';
import type { DashboardUpcomingMatch } from '../../types';
import { describeMatchStage, describeShortMatchStage } from '../../utils';
import { MatchVenueBadge } from './match-venue-badge';

type UpcomingMatchRowProps = {
  match: DashboardUpcomingMatch;
};

export const UpcomingMatchRow = ({ match }: UpcomingMatchRowProps) => (
  <li className={'group flex items-center gap-3 py-2.5 md:py-3'}>
    <span
      className={
        'shrink-0 font-mono font-semibold text-[11px] text-muted-foreground group-first:text-accent'
      }
    >
      {describeShortMatchStage(match)}
    </span>

    <div className="flex gap-2 mr-auto">
      <TeamCrest
        size={'lg'}
        name={match.opponent.name}
        crestUrl={match.opponent.crestUrl}
        className={'p-1.5'}
      />
      <div className={'flex min-w-0 flex-1 flex-col'}>
        <span className={'truncate font-semibold text-sm'}>
          {`vs ${match.opponent.name}`}
        </span>
        <span className={'truncate text-muted-foreground text-xs'}>
          {describeMatchStage(match)}
        </span>
      </div>
    </div>

    <MatchVenueBadge match={match} />
  </li>
);
