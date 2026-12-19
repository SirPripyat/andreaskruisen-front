import type { DirectedNegotiation } from '@/features/season/transfers';
import { AwaitingProposal } from './awaiting-proposal';
import { NothingAwaiting } from './nothing-awaiting';

type MarketAwaitingPanelProps = {
  awaiting: DirectedNegotiation[];
  pendingSent: number;
};

export const MarketAwaitingPanel = ({
  awaiting,
  pendingSent,
}: MarketAwaitingPanelProps) => {
  const [negotiation] = awaiting;

  if (!negotiation) return <NothingAwaiting pendingSent={pendingSent} />;

  return <AwaitingProposal negotiation={negotiation} total={awaiting.length} />;
};
