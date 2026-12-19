import type { MatchPlayerOption } from '@/features/season/tournaments';

const POSITION_GROUPS: { label: string; positions: string[] }[] = [
  { label: 'Atacante', positions: ['ATA', 'PD', 'PE'] },
  { label: 'Meio-campo', positions: ['VOL', 'MC', 'MD', 'ME', 'MEI'] },
  { label: 'Defesa', positions: ['ZAG', 'LD', 'LE'] },
  { label: 'Goleiro', positions: ['GOL'] },
];

export type PlayerGroup = { label: string; items: MatchPlayerOption[] };

export const groupPlayersByPosition = (
  players: MatchPlayerOption[],
): PlayerGroup[] =>
  POSITION_GROUPS.map((group) => ({
    label: group.label,
    items: players.filter((player) =>
      group.positions.includes(player.position),
    ),
  })).filter((group) => group.items.length > 0);
