import type { TransferPlayer } from '@/features/season/transfers';
import type { DashboardMarket } from '../types';

type DashboardTransfer = DashboardMarket['latestTransfers'][number];

type TransferTeam = DashboardTransfer['fromTeam'];

export type PlayerMovement = {
  key: string;
  player: TransferPlayer;
  from: TransferTeam;
  to: TransferTeam;
};

const toMovements = (
  transferId: DashboardTransfer['transferId'],
  players: TransferPlayer[],
  from: TransferTeam,
  to: TransferTeam,
): PlayerMovement[] =>
  players.map((player) => ({
    key: `${transferId}-${player.id}`,
    player,
    from,
    to,
  }));

export const toPlayerMovements = (
  transfers: DashboardTransfer[],
): PlayerMovement[] =>
  transfers.flatMap(
    ({ transferId, outgoingPlayers, incomingPlayers, fromTeam, toTeam }) => [
      ...toMovements(transferId, outgoingPlayers, fromTeam, toTeam),
      ...toMovements(transferId, incomingPlayers, toTeam, fromTeam),
    ],
  );
