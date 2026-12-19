import type { BracketRound } from '@/features/season/tournaments';
import { cn } from '@/lib';
import {
  getBracketPairs,
  ROUND_META,
  type RoundState,
  roundMatches,
} from '../../../utils';
import { BracketPair } from './bracket-pair';

type BracketColumnProps = {
  round: BracketRound;
  state: RoundState;
  roundIndex: number;
  isLast: boolean;
  bodyHeight: number;
  myTeamId?: string | null;
  onRegisterGoals: (matchId: string) => void;
};

export const BracketColumn = ({
  round,
  state,
  roundIndex,
  isLast,
  bodyHeight,
  myTeamId,
  onRegisterGoals,
}: BracketColumnProps) => {
  const meta = ROUND_META[state];

  return (
    <div className={'flex min-w-50 flex-1 flex-col gap-3'}>
      <div className={'flex h-6 items-center justify-between gap-2'}>
        <span
          className={cn(
            'truncate font-display font-extrabold text-lg uppercase',
            state === 'now' && 'text-accent',
          )}
        >
          {round.name}
        </span>
        <span className={cn('shrink-0 font-mono text-[11px]', meta.class)}>
          {meta.label(roundMatches(round))}
        </span>
      </div>

      <div className={'flex flex-col'} style={{ height: bodyHeight }}>
        {getBracketPairs(round).map((pair) => (
          <BracketPair
            key={pair.key}
            pair={pair}
            hasIncoming={roundIndex > 0}
            hasOutgoing={!isLast}
            myTeamId={myTeamId}
            onRegisterGoals={onRegisterGoals}
          />
        ))}
      </div>
    </div>
  );
};
