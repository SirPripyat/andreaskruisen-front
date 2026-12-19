import {
  getPayingTeam,
  getReceivingTeam,
  type Transfer,
  type TransferPlayer,
} from '@/features/season/transfers';

type TransferTeam = Transfer['fromTeam'];

export type BiggestTransfer = {
  player: TransferPlayer | undefined;
  from: TransferTeam;
  to: TransferTeam;
  cost: number;
};

export type MostActiveTeam = {
  team: TransferTeam;
  trades: number;
  arrivals: number;
  departures: number;
};

export type MyWindowBalance = {
  spent: number;
  received: number;
  net: number;
};

export type MarketInsights = {
  marketCount: number;
  negotiationCount: number;
  biggest: BiggestTransfer | null;
  mostActive: MostActiveTeam | null;
  myBalance: MyWindowBalance;
};

// Maior valor movimentado; o jogador exibido é o primeiro que andou na
// direção principal (compra pura vem com um dos lados vazio).
const findBiggest = (transfers: Transfer[]): BiggestTransfer | null => {
  const paid = transfers.filter((transfer) => transfer.cost !== 0);
  if (paid.length === 0) return null;

  const top = paid.reduce((best, transfer) =>
    Math.abs(transfer.cost) > Math.abs(best.cost) ? transfer : best,
  );

  const goesForward = top.outgoingPlayers.length > 0;

  return {
    player: goesForward ? top.outgoingPlayers[0] : top.incomingPlayers[0],
    from: goesForward ? top.fromTeam : top.toTeam,
    to: goesForward ? top.toTeam : top.fromTeam,
    cost: Math.abs(top.cost),
  };
};

// Quem mais apareceu em trocas; entradas/saídas contam jogadores.
const findMostActive = (transfers: Transfer[]): MostActiveTeam | null => {
  const byTeam = new Map<string, MostActiveTeam>();

  const touch = (team: TransferTeam, arrivals: number, departures: number) => {
    const current = byTeam.get(team.id) ?? {
      team,
      trades: 0,
      arrivals: 0,
      departures: 0,
    };
    byTeam.set(team.id, {
      ...current,
      trades: current.trades + 1,
      arrivals: current.arrivals + arrivals,
      departures: current.departures + departures,
    });
  };

  for (const transfer of transfers) {
    const outgoing = transfer.outgoingPlayers.length;
    const incoming = transfer.incomingPlayers.length;
    touch(transfer.fromTeam, incoming, outgoing);
    touch(transfer.toTeam, outgoing, incoming);
  }

  const teams = Array.from(byTeam.values());
  if (teams.length === 0) return null;

  return teams.reduce((best, team) =>
    team.trades > best.trades ? team : best,
  );
};

const computeMyBalance = (
  transfers: Transfer[],
  myTeamId: string | undefined,
): MyWindowBalance => {
  let spent = 0;
  let received = 0;

  for (const transfer of transfers) {
    const amount = Math.abs(transfer.cost);
    if (!myTeamId || amount === 0) continue;
    if (getPayingTeam(transfer).id === myTeamId) spent += amount;
    else if (getReceivingTeam(transfer).id === myTeamId) received += amount;
  }

  return { spent, received, net: received - spent };
};

export const getMarketInsights = (
  transfers: Transfer[],
  myTeamId: string | undefined,
): MarketInsights => ({
  marketCount: transfers.filter((transfer) => transfer.originType === 'MARKET')
    .length,
  negotiationCount: transfers.filter(
    (transfer) => transfer.originType === 'NEGOTIATION',
  ).length,
  biggest: findBiggest(transfers),
  mostActive: findMostActive(transfers),
  myBalance: computeMyBalance(transfers, myTeamId),
});
