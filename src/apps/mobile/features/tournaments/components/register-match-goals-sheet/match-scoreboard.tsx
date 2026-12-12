import { CalendarCheckIcon, ClockIcon, TrophyIcon } from 'lucide-react';
import { Badge } from '@/components/ui';
import {
  GoalScorers,
  type MatchDetail,
  type MatchTeamWithPlayers,
} from '@/features/season/tournaments';
import { cn, formatDate } from '@/lib';
import type { GoalSide } from './goal-side';
import { ScoreStepper } from './score-stepper';

const TeamCrest = ({ team }: { team: MatchTeamWithPlayers }) => (
  <img
    src={team.crestUrl}
    alt={''}
    className={'size-9 shrink-0 object-contain'}
    onError={(event) => {
      event.currentTarget.style.visibility = 'hidden';
    }}
  />
);

type GoalRowValue = { scorerId: string; assistId: string };

type MatchScoreboardProps = {
  match: MatchDetail;
  homeScore: number;
  awayScore: number;
  homeRows: GoalRowValue[];
  awayRows: GoalRowValue[];
  readOnly: boolean;
  onAdd: (side: GoalSide) => void;
  onRemoveLast: (side: GoalSide) => void;
};

export const MatchScoreboard = ({
  match,
  homeScore,
  awayScore,
  homeRows,
  awayRows,
  readOnly,
  onAdd,
  onRemoveLast,
}: MatchScoreboardProps) => {
  const { homeTeam, awayTeam, penalties } = match;

  return (
    <div
      className={'flex flex-col gap-3 rounded-2xl border bg-card px-1.5 py-3.5'}
    >
      <div className={'grid grid-cols-[minmax(0,1fr)_1rem_minmax(0,1fr)]'}>
        <div className={'flex min-w-0 flex-col items-center gap-1.5'}>
          <TeamCrest team={homeTeam} />
          <span className={'max-w-full truncate px-1 font-semibold text-sm'}>
            {homeTeam.name}
          </span>
          <ScoreStepper
            value={homeScore}
            teamName={homeTeam.name}
            readOnly={readOnly}
            onIncrement={() => onAdd('home')}
            onDecrement={() => onRemoveLast('home')}
            valueClassName={'text-accent'}
          />
        </div>

        <span
          className={
            'self-end pb-3 text-center font-semibold text-lg text-muted-foreground'
          }
        >
          {'×'}
        </span>

        {awayTeam ? (
          <div className={'flex min-w-0 flex-col items-center gap-1.5'}>
            <TeamCrest team={awayTeam} />
            <span className={'max-w-full truncate px-1 font-semibold text-sm'}>
              {awayTeam.name}
            </span>
            <ScoreStepper
              value={awayScore}
              teamName={awayTeam.name}
              readOnly={readOnly}
              onIncrement={() => onAdd('away')}
              onDecrement={() => onRemoveLast('away')}
            />
          </div>
        ) : (
          <span
            className={
              'self-center text-center text-muted-foreground text-sm italic'
            }
          >
            {'Bye'}
          </span>
        )}
      </div>

      {homeRows.length + awayRows.length > 0 && (
        <div className={'grid grid-cols-[minmax(0,1fr)_1rem_minmax(0,1fr)]'}>
          <GoalScorers team={homeTeam} rows={homeRows} align={'left'} />
          <span />
          {awayTeam ? (
            <GoalScorers team={awayTeam} rows={awayRows} align={'right'} />
          ) : (
            <span />
          )}
        </div>
      )}

      <div className={'flex flex-wrap items-center justify-center gap-2'}>
        <Badge
          variant={'outline'}
          className={cn(
            'gap-1 border-transparent',
            match.playedAt
              ? 'bg-muted text-muted-foreground'
              : 'bg-info-surface text-info',
          )}
        >
          {match.playedAt ? (
            <>
              <CalendarCheckIcon className={'size-3'} />
              {`Disputada em ${formatDate(match.playedAt)}`}
            </>
          ) : (
            <>
              <ClockIcon className={'size-3'} />
              {'Ainda não disputada'}
            </>
          )}
        </Badge>

        {readOnly && penalties && (
          <Badge
            variant={'outline'}
            className={
              'gap-1.5 border-transparent bg-muted text-muted-foreground'
            }
          >
            {'Pênaltis'}
            <span
              className={cn(
                'font-mono font-semibold tabular-nums',
                penalties.winnerTeamId === homeTeam.id && 'text-success',
              )}
            >
              {penalties.homeScore}
            </span>
            {'x'}
            <span
              className={cn(
                'font-mono font-semibold tabular-nums',
                penalties.winnerTeamId === awayTeam?.id && 'text-success',
              )}
            >
              {penalties.awayScore}
            </span>
            <TrophyIcon className={'size-3 text-success'} />
          </Badge>
        )}
      </div>
    </div>
  );
};
