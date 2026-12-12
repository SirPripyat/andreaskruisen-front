import { useMemo, useState } from 'react';
import {
  type Negotiation,
  type NegotiationDirection,
  useNegotiations,
} from '@/features/season/negotiations';

export type DirectedNegotiation = Negotiation & {
  direction: NegotiationDirection;
};

type NegotiationSectionKey = 'received' | 'sent' | 'closed';

export type NegotiationSection = {
  key: NegotiationSectionKey;
  title: string;
  count: number;
  negotiations: DirectedNegotiation[];
  hiddenCount: number;
};

// Encerradas ficam recolhidas: só as mais recentes até o usuário expandir.
const CLOSED_PREVIEW_COUNT = 3;

const byNewest = (a: DirectedNegotiation, b: DirectedNegotiation) =>
  new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();

const withDirection =
  (direction: NegotiationDirection) =>
  (negotiation: Negotiation): DirectedNegotiation => ({
    ...negotiation,
    direction,
  });

export const useMobileMarketNegotiations = () => {
  const [isClosedExpanded, setIsClosedExpanded] = useState(false);

  const received = useNegotiations({ direction: 'received' });
  const sent = useNegotiations({ direction: 'sent' });

  const negotiations = useMemo(
    () =>
      [
        ...(received.data ?? []).map(withDirection('received')),
        ...(sent.data ?? []).map(withDirection('sent')),
      ].sort(byNewest),
    [received.data, sent.data],
  );

  const sections = useMemo<NegotiationSection[]>(() => {
    const isPending = (negotiation: DirectedNegotiation) =>
      negotiation.status === 'PENDING';

    const waitingForMe = negotiations.filter(
      (negotiation) =>
        isPending(negotiation) && negotiation.direction === 'received',
    );
    const waitingForThem = negotiations.filter(
      (negotiation) =>
        isPending(negotiation) && negotiation.direction === 'sent',
    );
    const closed = negotiations.filter(
      (negotiation) => !isPending(negotiation),
    );
    const visibleClosed = isClosedExpanded
      ? closed
      : closed.slice(0, CLOSED_PREVIEW_COUNT);

    const allSections: NegotiationSection[] = [
      {
        key: 'received',
        title: 'Aguardando você',
        count: waitingForMe.length,
        negotiations: waitingForMe,
        hiddenCount: 0,
      },
      {
        key: 'sent',
        title: 'Enviadas',
        count: waitingForThem.length,
        negotiations: waitingForThem,
        hiddenCount: 0,
      },
      {
        key: 'closed',
        title: 'Encerradas',
        count: closed.length,
        negotiations: visibleClosed,
        hiddenCount: closed.length - visibleClosed.length,
      },
    ];

    return allSections.filter((section) => section.count > 0);
  }, [negotiations, isClosedExpanded]);

  return {
    sections,
    hasNegotiations: negotiations.length > 0,
    expandClosed: () => setIsClosedExpanded(true),
    isPending: received.isPending || sent.isPending,
    isError: received.isError || sent.isError,
    error: received.error ?? sent.error,
  };
};
