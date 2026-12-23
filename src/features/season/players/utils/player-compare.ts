import type { PlayerRating } from '@/features/admin/players';
import { getPositionGroup } from '@/lib';
import type { PlayerDetail } from '../types';
import {
  GOALKEEPER_ATTRIBUTE_CATEGORY,
  getCategoryAverage,
  getRadarValues,
  OUTFIELD_ATTRIBUTE_CATEGORIES,
  type PlayerAttributeCategory,
  type RadarKey,
} from './player-attribute-categories';

export const MAX_COMPARED_PLAYERS = 3;

export const PLAYER_COMPARE_TABS = ['attributes', 'positions'] as const;

export type PlayerCompareTab = (typeof PLAYER_COMPARE_TABS)[number];

export const getPlayerComparePath = (ids: string[]) =>
  `/players/compare?ids=${ids.map(encodeURIComponent).join(',')}`;

// Campo de cima para baixo, da esquerda para a direita.
const POSITION_ORDER = [
  'PE',
  'ATA',
  'PD',
  'MEI',
  'ME',
  'MC',
  'MD',
  'ADE',
  'VOL',
  'ADD',
  'LE',
  'ZAG',
  'LD',
  'GOL',
];

export type CompareValue = {
  value: number | null;
  isBest: boolean;
};

export type CompareRow = {
  key: string;
  label: string;
  values: CompareValue[];
};

export type CompareCategory = {
  key: string;
  label: string;
  averages: CompareValue[];
  rows: CompareRow[];
};

export type ComparePositionRow = CompareRow & {
  natural: boolean[];
};

export type PlayerComparison = {
  general: CompareRow[];
  categories: CompareCategory[];
  positions: ComparePositionRow[];
  radar: Record<RadarKey, number>[] | null;
  leads: number[];
  totalAttributes: number;
};

// Destaca o maior valor da linha; com menos de 2 valores ou tudo empatado
// não há destaque.
export const toCompareValues = (values: (number | null)[]): CompareValue[] => {
  const numbers = values.filter((value): value is number => value !== null);
  const max = Math.max(...numbers);
  const hasBest = numbers.length >= 2 && numbers.some((value) => value < max);

  return values.map((value) => ({
    value,
    isBest: hasBest && value === max,
  }));
};

export const isGoalkeeperPlayer = (player: PlayerDetail) =>
  player.positions.some(({ position }) => getPositionGroup(position) === 'GOL');

// Atributos de linha se houver algum jogador de linha; goleiro se houver
// algum goleiro.
const getCompareCategories = (players: PlayerDetail[]) => {
  const goalkeepers = players.filter(isGoalkeeperPlayer).length;
  const hasOutfield = goalkeepers < players.length;

  return [
    ...(hasOutfield ? OUTFIELD_ATTRIBUTE_CATEGORIES : []),
    ...(goalkeepers > 0 ? [GOALKEEPER_ATTRIBUTE_CATEGORY] : []),
  ];
};

const toCategory = (
  ratings: (PlayerRating | null)[],
  category: PlayerAttributeCategory,
): CompareCategory => ({
  key: category.key,
  label: category.label,
  averages: toCompareValues(
    ratings.map((rating) =>
      rating ? getCategoryAverage(rating, category) : null,
    ),
  ),
  rows: category.attributes.map(({ key, label }) => ({
    key,
    label,
    values: toCompareValues(ratings.map((rating) => rating?.[key] ?? null)),
  })),
});

const toPositionRows = (
  ratings: (PlayerRating | null)[],
): ComparePositionRow[] => {
  const positions = new Set(
    ratings.flatMap(
      (rating) => rating?.positionRatings.map(({ position }) => position) ?? [],
    ),
  );
  const orderOf = (position: string) => {
    const index = POSITION_ORDER.indexOf(position);
    return index === -1 ? POSITION_ORDER.length : index;
  };

  return [...positions]
    .sort((a, b) => orderOf(a) - orderOf(b))
    .map((position) => {
      const entries = ratings.map((rating) =>
        rating?.positionRatings.find((entry) => entry.position === position),
      );

      return {
        key: position,
        label: position,
        values: toCompareValues(entries.map((entry) => entry?.overall ?? null)),
        natural: entries.map((entry) => entry?.natural ?? false),
      };
    });
};

export const buildPlayerComparison = (
  players: PlayerDetail[],
): PlayerComparison => {
  const ratings = players.map((player) => player.latestRating);
  const categories = getCompareCategories(players).map((category) =>
    toCategory(ratings, category),
  );
  const rows = categories.flatMap((category) => category.rows);
  const hasOutfield = categories.some((category) => category.key !== 'gk');

  return {
    general: [
      {
        key: 'skillMoves',
        label: 'Habilidades',
        values: toCompareValues(
          ratings.map((rating) => rating?.skillMoves ?? null),
        ),
      },
      {
        key: 'weakFootAbility',
        label: 'Pé fraco',
        values: toCompareValues(
          ratings.map((rating) => rating?.weakFootAbility ?? null),
        ),
      },
    ],
    categories,
    positions: toPositionRows(ratings),
    radar:
      hasOutfield && ratings.every(Boolean)
        ? ratings.map((rating) => getRadarValues(rating as PlayerRating))
        : null,
    leads: players.map(
      (_, index) => rows.filter((row) => row.values[index]?.isBest).length,
    ),
    totalAttributes: rows.length,
  };
};
