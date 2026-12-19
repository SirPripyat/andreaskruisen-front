import {
  type Negotiation,
  type NegotiationDirection,
  useNegotiations,
} from '@/features/season/negotiations';
import type { DirectedNegotiation } from '@/features/season/transfers';

type NegotiationSectionKey = 'received' | 'sent' | 'closed';

export type NegotiationSection = {
  key: NegotiationSectionKey;
  title: string;
  count: number;
  negotiations: DirectedNegotiation[];
};

const byNewest = (a: DirectedNegotiation, b: DirectedNegotiation) =>
  new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();

const withDirection =
  (direction: NegotiationDirection) =>
  (negotiation: Negotiation): DirectedNegotiation => ({
    ...negotiation,
    direction,
  });

const isPending = (negotiation: DirectedNegotiation) =>
  negotiation.status === 'PENDING';

export const useMarketNegotiationSections = () => {
  const received = useNegotiations({ direction: 'received' });
  const sent = useNegotiations({ direction: 'sent' });

  const negotiations = [
    ...(received.data ?? []).map(withDirection('received')),
    ...(sent.data ?? []).map(withDirection('sent')),
  ].sort(byNewest);

  const waitingForMe = negotiations.filter(
    (negotiation) =>
      isPending(negotiation) && negotiation.direction === 'received',
  );
  const waitingForThem = negotiations.filter(
    (negotiation) => isPending(negotiation) && negotiation.direction === 'sent',
  );
  const closed = negotiations.filter((negotiation) => !isPending(negotiation));

  const allSections: NegotiationSection[] = [
    {
      key: 'received',
      title: 'Aguardando você',
      count: waitingForMe.length,
      negotiations: waitingForMe,
    },
    {
      key: 'sent',
      title: 'Enviadas',
      count: waitingForThem.length,
      negotiations: waitingForThem,
    },
    {
      key: 'closed',
      title: 'Encerradas',
      count: closed.length,
      negotiations: closed,
    },
  ];

  return {
    sections: allSections.filter((section) => section.count > 0),
    hasNegotiations: negotiations.length > 0,
    isPending: received.isPending || sent.isPending,
    isError: received.isError || sent.isError,
    error: received.error ?? sent.error,
  };
};
