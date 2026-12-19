import type { DashboardNegotiation } from '../types';

export type NegotiationPlayer = DashboardNegotiation['outgoingPlayers'][number];

export const describeOffer = (players: NegotiationPlayer[]) =>
  players.map((player) => player.name).join(', ');
