import { Button, Checkbox, TooltipWrapper } from '@/components';
import {
  getMatchStatus,
  type MatchListItem,
} from '@/features/season/tournaments';
import { cn } from '@/lib';
import { getMatchAction } from '../../../utils';
import { TeamSide } from './fixture-team-side';

type FixtureRowProps = {
  match: MatchListItem;
  myTeamId?: string | null;
  selected: boolean;
  onToggleSelect?: (matchId: string) => void;
  onRegisterGoals: (matchId: string) => void;
};

export const FixtureRow = ({
  match,
  myTeamId,
  selected,
  onToggleSelect,
  onRegisterGoals,
}: FixtureRowProps) => {
  const status = getMatchStatus(match);
  const { homeTeam, awayTeam, penalties } = match;

  if (!awayTeam) return null;

  const isHomeMine = homeTeam.id === myTeamId;
  const isAwayMine = awayTeam.id === myTeamId;
  const isMine = isHomeMine || isAwayMine;
  const canSelect = !!onToggleSelect && !status.played && !match.locked;

  const action = getMatchAction(match.locked, status.played);

  return (
    <div
      className={cn(
        'flex min-h-14 items-center gap-2.5 border-t py-2 pr-2 pl-3.5 first:border-t-0',
        isMine &&
          'bg-accent-surface/75 shadow-[inset_3px_0_0_var(--color-accent)]',
      )}
    >
      <span className={'flex w-4.5 shrink-0 justify-center'}>
        {canSelect && (
          <Checkbox
            checked={selected}
            onCheckedChange={() => onToggleSelect?.(match.id)}
            aria-label={'Selecionar partida para simular'}
            className={'size-4.5 rounded-[5px] border-border-strong'}
          />
        )}
      </span>

      <TeamSide
        team={homeTeam}
        isMine={isHomeMine}
        isLoser={status.awayWinner}
        align={'right'}
      />

      <span className={'flex shrink-0 flex-col items-center gap-0.5'}>
        <span
          className={cn(
            'min-w-14 rounded-md bg-background px-2 py-1 text-center font-bold font-mono text-sm tabular-nums',
            !status.played && 'text-muted-foreground',
          )}
        >
          {status.played ? `${match.homeScore} – ${match.awayScore}` : '—'}
        </span>
        {penalties && (
          <span className={'font-mono text-[10px] text-muted-foreground'}>
            {`pên. ${penalties.homeScore}-${penalties.awayScore}`}
          </span>
        )}
      </span>

      <TeamSide
        team={awayTeam}
        isMine={isAwayMine}
        isLoser={status.homeWinner}
        align={'left'}
      />

      <TooltipWrapper label={action.label}>
        <Button variant="ghost" onClick={() => onRegisterGoals(match.id)}>
          <action.Icon className={'size-4'} />
        </Button>
      </TooltipWrapper>
    </div>
  );
};
