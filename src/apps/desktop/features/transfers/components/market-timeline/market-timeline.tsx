import type { ReactNode } from 'react';
import { getErrorMessage } from '@/lib';
import { useMarketTimeline } from '../../hooks';
import { TimelineDay } from './timeline-day';
import { TimelineSkeleton } from './timeline-skeleton';
import { TimelineTeamFilter } from './timeline-team-filter';

type MarketTimelineProps = {
  emptyState: ReactNode;
};

export const MarketTimeline = ({ emptyState }: MarketTimelineProps) => {
  const {
    teamId,
    setTeamId,
    teams,
    selectedTeam,
    days,
    isPending,
    isError,
    error,
  } = useMarketTimeline();

  return (
    <div className={'flex flex-col gap-6'}>
      {teams.length > 0 && (
        <TimelineTeamFilter teams={teams} value={teamId} onChange={setTeamId} />
      )}

      {isPending && <TimelineSkeleton />}

      {isError && (
        <p className={'text-destructive text-sm'}>
          {getErrorMessage(
            error,
            'Não foi possível carregar as transferências.',
          )}
        </p>
      )}

      {!isPending &&
        !isError &&
        days.length === 0 &&
        (selectedTeam ? (
          <p className={'text-muted-foreground text-sm'}>
            {`Nenhuma transferência envolvendo ${selectedTeam.name}.`}
          </p>
        ) : (
          emptyState
        ))}

      {days.map((day) => (
        <TimelineDay key={day.key} day={day} />
      ))}
    </div>
  );
};
