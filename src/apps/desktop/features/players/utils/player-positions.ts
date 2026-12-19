import type {
  PlayerPositionRating,
  PlayerRole,
} from '@/features/admin/players';

// Linhas do campo (de cima para baixo) com o `top` em % de cada uma.
export const PITCH_ROWS: { top: number; positions: string[] }[] = [
  { top: 9, positions: ['PE', 'ATA', 'PD'] },
  { top: 25, positions: ['MEI'] },
  { top: 41, positions: ['ME', 'MC', 'MD'] },
  { top: 57, positions: ['ADE', 'VOL', 'ADD'] },
  { top: 73, positions: ['LE', 'ZAG', 'LD'] },
  { top: 90, positions: ['GOL'] },
];

export const PITCH_ROW_COLUMNS: Record<number, number[]> = {
  1: [50],
  2: [32, 68],
  3: [22, 50, 78],
};

// Maior overall primeiro; no empate, a posição natural vem antes.
export const sortPositionRatings = (positionRatings: PlayerPositionRating[]) =>
  [...positionRatings].sort(
    (a, b) => b.overall - a.overall || Number(b.natural) - Number(a.natural),
  );

export const getBestPositionRating = (
  positionRatings: PlayerPositionRating[],
) => sortPositionRatings(positionRatings)[0] ?? null;

export const sortRolesByLevel = (roles: PlayerRole[]) =>
  [...roles].sort((a, b) => b.level - a.level);
