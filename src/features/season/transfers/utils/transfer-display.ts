import type { Transfer, TransferPlayer } from '../types';

type TransferTeam = Transfer['fromTeam'];

export type TransferPlayerMove = {
  player: TransferPlayer;
  from: TransferTeam;
  to: TransferTeam;
};

// outgoingPlayers vão de fromTeam para toTeam; incomingPlayers fazem o
// caminho inverso. Uma linha por jogador.
export const toPlayerMoves = (transfer: Transfer): TransferPlayerMove[] => [
  ...transfer.outgoingPlayers.map((player) => ({
    player,
    from: transfer.fromTeam,
    to: transfer.toTeam,
  })),
  ...transfer.incomingPlayers.map((player) => ({
    player,
    from: transfer.toTeam,
    to: transfer.fromTeam,
  })),
];

// Numa compra/venda pura um dos lados vem vazio: a seta aponta só pra direção
// em que os jogadores andaram.
export const describeTransferTeams = ({
  fromTeam,
  toTeam,
  outgoingPlayers,
  incomingPlayers,
}: Transfer) => {
  if (incomingPlayers.length === 0) return `${fromTeam.name} → ${toTeam.name}`;
  if (outgoingPlayers.length === 0) return `${toTeam.name} → ${fromTeam.name}`;
  return `${fromTeam.name} ⇄ ${toTeam.name}`;
};

// fromTeam é o time de quem pediu a operação e é quem paga; custo negativo
// (saldo líquido de uma negociação) significa que o outro lado pagou.
export const getPayingTeam = ({ cost, fromTeam, toTeam }: Transfer) =>
  cost >= 0 ? fromTeam : toTeam;

export const getReceivingTeam = ({ cost, fromTeam, toTeam }: Transfer) =>
  cost >= 0 ? toTeam : fromTeam;
