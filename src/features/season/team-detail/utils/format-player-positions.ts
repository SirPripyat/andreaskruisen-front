import type { RosterPlayer } from '@/features/season/squads';

// Posições cadastradas do jogador, a principal primeiro: "ME · MD".
export const formatPlayerPositions = (player: RosterPlayer) =>
  [...player.positions]
    .sort((a, b) => Number(b.isPrimary) - Number(a.isPrimary))
    .map((item) => item.position)
    .join(' · ') || player.position;
