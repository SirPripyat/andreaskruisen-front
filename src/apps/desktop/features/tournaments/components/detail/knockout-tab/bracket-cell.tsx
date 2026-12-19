import type { BracketSlot } from '@/features/season/tournaments';
import { cn } from '@/lib';
import { STUB } from '../../../constants';
import { SlotCard } from './slot-card';

type BracketCellProps = {
  slot: BracketSlot;
  weight: number;
  hasIncoming: boolean;
  hasOutgoing: boolean;
  myTeamId?: string | null;
  onRegisterGoals: (matchId: string) => void;
};

export const BracketCell = ({
  slot,
  weight,
  hasIncoming,
  hasOutgoing,
  myTeamId,
  onRegisterGoals,
}: BracketCellProps) => {
  return (
    <div
      className={'relative flex flex-col justify-center'}
      style={{ flexGrow: weight, flexBasis: 0 }}
    >
      {slot.kind !== 'bye' && (
        <div className={'relative'}>
          {hasIncoming && (
            <span
              aria-hidden={true}
              className={cn(
                'absolute top-1/2 right-full h-px bg-border-strong',
                STUB,
              )}
            />
          )}
          {hasOutgoing && (
            <span
              aria-hidden={true}
              className={cn(
                'absolute top-1/2 left-full h-px bg-border-strong',
                STUB,
              )}
            />
          )}
          <SlotCard
            slot={slot}
            myTeamId={myTeamId}
            onRegisterGoals={onRegisterGoals}
          />
        </div>
      )}
    </div>
  );
};
