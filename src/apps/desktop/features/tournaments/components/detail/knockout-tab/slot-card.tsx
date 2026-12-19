import { TooltipWrapper } from '@/components';
import { Button } from '@/components/ui';
import {
  type BracketSlot,
  getMatchStatus,
} from '@/features/season/tournaments';
import { cn } from '@/lib';
import { getMatchAction } from '../../../utils';
import { MatchRow } from './match-row';
import { SideRow } from './side-row';

type SlotCardProps = {
  slot: Exclude<BracketSlot, { kind: 'bye' }>;
  myTeamId?: string | null;
  onRegisterGoals: (matchId: string) => void;
};

export const SlotCard = ({
  slot,
  myTeamId,
  onRegisterGoals,
}: SlotCardProps) => {
  if (slot.kind === 'projected')
    return (
      <div
        className={
          'flex flex-col overflow-hidden rounded-xl border border-border-strong border-dashed [&>*+*]:border-dashed'
        }
      >
        <SideRow
          side={slot.home}
          isMine={!!myTeamId && slot.home.team?.id === myTeamId}
        />
        <SideRow
          side={slot.away}
          isMine={!!myTeamId && slot.away.team?.id === myTeamId}
        />
      </div>
    );

  const { match } = slot;
  const status = getMatchStatus(match);
  const isHomeMine = match.homeTeam.id === myTeamId;
  const isAwayMine = !!match.awayTeam && match.awayTeam.id === myTeamId;
  const isMine = isHomeMine || isAwayMine;
  const isMyPending = isMine && !status.played && !match.locked;

  const action = getMatchAction(match.locked, status.played);

  return (
    <div
      className={cn(
        'flex overflow-hidden rounded-xl border bg-card',
        isMyPending &&
          'border-accent bg-accent-surface/40 ring-3 ring-accent/15',
      )}
    >
      <div className={'flex min-w-0 flex-1 flex-col'}>
        <MatchRow
          team={match.homeTeam}
          score={match.homeScore}
          penalties={match.penalties?.homeScore ?? null}
          isWinner={status.homeWinner}
          isLoser={status.awayWinner}
          isMine={isHomeMine}
        />
        {match.awayTeam && (
          <MatchRow
            team={match.awayTeam}
            score={match.awayScore}
            penalties={match.penalties?.awayScore ?? null}
            isWinner={status.awayWinner}
            isLoser={status.homeWinner}
            isMine={isAwayMine}
          />
        )}
      </div>

      <TooltipWrapper label={action.label}>
        <Button
          variant={'unstyled'}
          type={'button'}
          aria-label={`${action.label}: ${match.homeTeam.name} x ${match.awayTeam?.name ?? ''}`}
          onClick={() => onRegisterGoals(match.id)}
          className={cn(
            'grid w-9 shrink-0 place-items-center border-l text-muted-foreground transition-colors hover:bg-muted hover:text-foreground',
            isMyPending && 'border-accent/40 text-accent hover:text-accent',
          )}
        >
          <action.Icon className={'size-4'} />
        </Button>
      </TooltipWrapper>
    </div>
  );
};
