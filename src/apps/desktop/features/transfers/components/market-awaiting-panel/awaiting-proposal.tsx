import {
  type DirectedNegotiation,
  getNegotiationPerspective,
} from '@/features/season/transfers';
import { AwaitingActions } from './awaiting-actions';
import { AwaitingCoins } from './awaiting-coins';
import { AwaitingCounterparty } from './awaiting-counterparty';
import { AwaitingProposalHeader } from './awaiting-proposal-header';
import { AwaitingSwap } from './awaiting-swap';

type AwaitingProposalProps = {
  negotiation: DirectedNegotiation;
  total: number;
};

export const AwaitingProposal = ({
  negotiation,
  total,
}: AwaitingProposalProps) => {
  const { counterparty, playersIn, playersOut, signedCoins } =
    getNegotiationPerspective(negotiation);

  return (
    <div
      className={
        'flex min-w-0 flex-[1_1_340px] flex-col gap-4.5 rounded-r-2xl bg-accent p-8 text-white'
      }
    >
      <AwaitingProposalHeader
        total={total}
        receivedAt={negotiation.createdAt}
      />
      <AwaitingCounterparty counterparty={counterparty} />
      <AwaitingSwap playersIn={playersIn} playersOut={playersOut} />
      {signedCoins !== 0 && <AwaitingCoins signedCoins={signedCoins} />}
      <AwaitingActions negotiationId={negotiation.id} />
    </div>
  );
};
