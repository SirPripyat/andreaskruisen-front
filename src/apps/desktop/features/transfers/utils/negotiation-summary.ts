import {
  type DirectedNegotiation,
  getNegotiationPerspective,
} from '@/features/season/transfers';
import { formatSigned } from '@/lib';

const joinNames = (players: { name: string }[]) =>
  players.map((player) => player.name).join(', ');

// "João Neves ⇄ Galeno · −1.500": quem chegou, quem saiu e as moedas.
export const summarizeNegotiation = (negotiation: DirectedNegotiation) => {
  const { playersIn, playersOut, signedCoins } =
    getNegotiationPerspective(negotiation);

  const players = [joinNames(playersIn), joinNames(playersOut)]
    .filter(Boolean)
    .join(playersIn.length > 0 && playersOut.length > 0 ? ' ⇄ ' : '');

  const coins = signedCoins === 0 ? '' : formatSigned(signedCoins);

  return [players, coins].filter(Boolean).join(' · ');
};
