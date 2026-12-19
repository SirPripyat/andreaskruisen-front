import type { BracketPairData } from '../../../utils';
import { BracketCell } from './bracket-cell';
import { PairConnector } from './pair-connector';

type BracketPairProps = {
  pair: BracketPairData;
  hasIncoming: boolean;
  hasOutgoing: boolean;
  myTeamId?: string | null;
  onRegisterGoals: (matchId: string) => void;
};

export const BracketPair = ({
  pair: { top, bottom },
  hasIncoming,
  hasOutgoing,
  myTeamId,
  onRegisterGoals,
}: BracketPairProps) => {
  const topWeight = top?.weight ?? 0;
  const bottomWeight = bottom?.weight ?? 0;
  const isLinked =
    hasOutgoing &&
    !!top &&
    !!bottom &&
    top.slot.kind !== 'bye' &&
    bottom.slot.kind !== 'bye';

  return (
    <div
      className={'relative flex flex-col'}
      style={{ flexGrow: topWeight + bottomWeight, flexBasis: 0 }}
    >
      {isLinked && (
        <PairConnector topWeight={topWeight} bottomWeight={bottomWeight} />
      )}
      {top && (
        <BracketCell
          slot={top.slot}
          weight={top.weight}
          hasIncoming={hasIncoming}
          hasOutgoing={hasOutgoing}
          myTeamId={myTeamId}
          onRegisterGoals={onRegisterGoals}
        />
      )}
      {bottom && (
        <BracketCell
          slot={bottom.slot}
          weight={bottom.weight}
          hasIncoming={hasIncoming}
          hasOutgoing={hasOutgoing}
          myTeamId={myTeamId}
          onRegisterGoals={onRegisterGoals}
        />
      )}
    </div>
  );
};
