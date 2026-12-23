import type { RosterBySector, RosterPlayer } from '@/features/season/squads';
import type { TransferQuote } from '@/features/season/transfers';
import {
  formatNumber,
  getPositionGroup,
  type PositionGroup,
  pluralize,
} from '@/lib';

export const MAX_PLAYERS_PER_SIDE = 2;

export type PositionFilter = 'ALL' | PositionGroup;

export const POSITION_FILTER_OPTIONS: {
  value: PositionFilter;
  label: string;
}[] = [
  { value: 'ALL', label: 'Todos' },
  { value: 'GOL', label: 'GOL' },
  { value: 'DEF', label: 'DEF' },
  { value: 'MID', label: 'MEI' },
  { value: 'ATT', label: 'ATA' },
];

const SECTOR_ORDER: (keyof RosterBySector)[] = [
  'goalkeepers',
  'defenders',
  'midfielders',
  'attackers',
];

const normalize = (text: string) =>
  text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase();

export const flattenRoster = (roster: RosterBySector | undefined) =>
  roster ? SECTOR_ORDER.flatMap((sector) => roster[sector] ?? []) : [];

export const findRosterPlayers = (
  roster: RosterBySector | undefined,
  playerIds: string[],
) => {
  const players = flattenRoster(roster);
  return playerIds
    .map((playerId) => players.find((player) => player.id === playerId))
    .filter((player): player is RosterPlayer => Boolean(player));
};

export const filterRosterPlayers = (
  players: RosterPlayer[],
  filter: PositionFilter,
  query: string,
) => {
  const needle = normalize(query.trim());
  return players.filter(
    (player) =>
      (filter === 'ALL' || getPositionGroup(player.position) === filter) &&
      (!needle || normalize(player.name).includes(needle)),
  );
};

const joinNames = (players: RosterPlayer[]) =>
  players.map((player) => player.name).join(' + ');

// "Entrega Cano · recebe Estêvão · paga 1.200 · 1 cláusula" — o rodapé da
// proposta direta. coinAmount positivo: meu time paga; negativo: recebe.
export const describeProposal = ({
  outgoingPlayers,
  incomingPlayers,
  coinAmount,
  clausesCount,
}: {
  outgoingPlayers: RosterPlayer[];
  incomingPlayers: RosterPlayer[];
  coinAmount: number | undefined;
  clausesCount: number;
}) => {
  const parts = [
    outgoingPlayers.length > 0 && `Entrega ${joinNames(outgoingPlayers)}`,
    incomingPlayers.length > 0 && `recebe ${joinNames(incomingPlayers)}`,
    coinAmount &&
      `${coinAmount > 0 ? 'paga' : 'recebe'} ${formatNumber(Math.abs(coinAmount))}`,
    clausesCount > 0 &&
      `${clausesCount} ${pluralize(clausesCount, 'cláusula', 'cláusulas')}`,
  ].filter(Boolean);

  if (parts.length === 0) return 'Escolha o que entra e o que sai.';
  const text = parts.join(' · ');
  return `${text.charAt(0).toUpperCase()}${text.slice(1)}`;
};

// Referência de mercado pra proposta direta: o mesmo custo que a troca
// teria com CPU (diferença de overall, ver QuoteTransferUseCase). Só existe
// quando meu lado recebe mais overall — aí sugere que eu pague.
export const describeCoinReference = (quote: TransferQuote | undefined) => {
  if (!quote) {
    return 'Escolha jogadores dos dois lados para ver a referência de mercado.';
  }
  const diff = quote.incomingOverallSum - quote.outgoingOverallSum;
  if (quote.cost <= 0) {
    return diff === 0
      ? 'Referência de mercado: troca equilibrada pela diferença de overall.'
      : `Referência de mercado: sem custo, você entrega ${Math.abs(diff)} de overall a mais.`;
  }
  return `Referência de mercado: você paga ${formatNumber(quote.cost)} moedas (diferença de ${diff} de overall).`;
};

export const describeCpuCost = (
  quote: TransferQuote | undefined,
  useCoupon: boolean,
) => {
  if (!quote) return 'Escolha um jogador de cada lado para calcular o custo.';
  const diff = Math.max(0, quote.incomingOverallSum - quote.outgoingOverallSum);
  return [
    `Overall ${quote.incomingOverallSum} entra, ${quote.outgoingOverallSum} sai`,
    `diferença de ${diff}`,
    quote.feeEnabled && 'inclui a taxa da janela',
    useCoupon && 'zerado pelo cupom',
  ]
    .filter(Boolean)
    .join(' · ');
};
