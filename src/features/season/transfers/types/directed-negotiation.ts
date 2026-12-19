import type {
  Negotiation,
  NegotiationDirection,
} from '@/features/season/negotiations';

// Negociação + de que lado o usuário está (recebida ou enviada).
export type DirectedNegotiation = Negotiation & {
  direction: NegotiationDirection;
};
