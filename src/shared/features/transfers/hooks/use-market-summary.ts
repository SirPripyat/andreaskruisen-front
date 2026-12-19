import {
  type Negotiation,
  useNegotiations,
} from '@/features/season/negotiations';
import { useTransfers } from '@/features/season/transfers';

const countPending = (negotiations: Negotiation[] | undefined) =>
  negotiations?.filter((negotiation) => negotiation.status === 'PENDING')
    .length ?? 0;

// Números do card da janela: volume de trocas e propostas em aberto.
export const useMarketSummary = () => {
  const { data: transfers } = useTransfers();
  const { data: received } = useNegotiations({ direction: 'received' });
  const { data: sent } = useNegotiations({ direction: 'sent' });

  return {
    tradeCount: transfers?.length ?? 0,
    tradeVolume:
      transfers?.reduce((sum, transfer) => sum + transfer.cost, 0) ?? 0,
    pendingReceived: countPending(received),
    pendingSent: countPending(sent),
  };
};

export type MarketSummary = ReturnType<typeof useMarketSummary>;
