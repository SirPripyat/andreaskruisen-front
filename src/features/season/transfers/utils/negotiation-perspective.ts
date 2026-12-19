import type { DirectedNegotiation } from '../types';

// Lê a negociação do ponto de vista de quem está vendo: quem é o outro lado,
// quem chega, quem sai e quanto entra/sai de moedas (positivo = você recebe).
export const getNegotiationPerspective = (negotiation: DirectedNegotiation) => {
  const isReceived = negotiation.direction === 'received';

  // outgoingPlayers saem de quem propõe.
  const playersIn = isReceived
    ? negotiation.outgoingPlayers
    : negotiation.incomingPlayers;
  const playersOut = isReceived
    ? negotiation.incomingPlayers
    : negotiation.outgoingPlayers;

  // coinAmount positivo = quem propõe paga.
  const signedCoins =
    negotiation.coinAmount === null
      ? 0
      : isReceived
        ? negotiation.coinAmount
        : -negotiation.coinAmount;

  return {
    isReceived,
    counterparty: isReceived
      ? negotiation.proposingSquad
      : negotiation.targetSquad,
    playersIn,
    playersOut,
    signedCoins,
  };
};
