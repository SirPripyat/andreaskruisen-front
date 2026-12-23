import type { PlayerRating } from '@/features/admin/players';

// Só os atributos numéricos obrigatórios (pac/sho/... são nullable e ficam fora).
type RatingAttributeKey = {
  [K in keyof PlayerRating]: PlayerRating[K] extends number ? K : never;
}[keyof PlayerRating];

export type RadarKey = 'pac' | 'sho' | 'pas' | 'dri' | 'def' | 'phy';

export type PlayerAttributeCategory = {
  key: RadarKey | 'gk';
  label: string;
  attributes: { key: RatingAttributeKey; label: string }[];
};

export const OUTFIELD_ATTRIBUTE_CATEGORIES: PlayerAttributeCategory[] = [
  {
    key: 'pac',
    label: 'Ritmo',
    attributes: [
      { key: 'acceleration', label: 'Aceleração' },
      { key: 'sprintSpeed', label: 'Velocidade' },
    ],
  },
  {
    key: 'sho',
    label: 'Finalização',
    attributes: [
      { key: 'positioning', label: 'Posicionamento' },
      { key: 'finishing', label: 'Finalização' },
      { key: 'shotPower', label: 'Força do chute' },
      { key: 'longShots', label: 'Chute de longe' },
      { key: 'volleys', label: 'Voleio' },
      { key: 'penalties', label: 'Pênaltis' },
    ],
  },
  {
    key: 'pas',
    label: 'Passe',
    attributes: [
      { key: 'vision', label: 'Visão' },
      { key: 'crossing', label: 'Cruzamento' },
      { key: 'freeKickAccuracy', label: 'Falta' },
      { key: 'shortPassing', label: 'Passe curto' },
      { key: 'longPassing', label: 'Passe longo' },
      { key: 'curve', label: 'Curva' },
    ],
  },
  {
    key: 'dri',
    label: 'Drible',
    attributes: [
      { key: 'agility', label: 'Agilidade' },
      { key: 'balance', label: 'Equilíbrio' },
      { key: 'reactions', label: 'Reação' },
      { key: 'ballControl', label: 'Controle de bola' },
      { key: 'dribbling', label: 'Drible' },
      { key: 'composure', label: 'Compostura' },
    ],
  },
  {
    key: 'def',
    label: 'Defesa',
    attributes: [
      { key: 'interceptions', label: 'Interceptação' },
      { key: 'headingAccuracy', label: 'Cabeceio' },
      { key: 'defensiveAwareness', label: 'Consciência defensiva' },
      { key: 'standingTackle', label: 'Desarme em pé' },
      { key: 'slidingTackle', label: 'Carrinho' },
    ],
  },
  {
    key: 'phy',
    label: 'Físico',
    attributes: [
      { key: 'jumping', label: 'Impulsão' },
      { key: 'stamina', label: 'Resistência' },
      { key: 'strength', label: 'Força' },
      { key: 'aggression', label: 'Agressividade' },
    ],
  },
];

export const GOALKEEPER_ATTRIBUTE_CATEGORY: PlayerAttributeCategory = {
  key: 'gk',
  label: 'Goleiro',
  attributes: [
    { key: 'gkDiving', label: 'Reflexo (voo)' },
    { key: 'gkHandling', label: 'Manejo' },
    { key: 'gkKicking', label: 'Chute' },
    { key: 'gkPositioning', label: 'Posicionamento' },
    { key: 'gkReflexes', label: 'Reflexos' },
  ],
};

export const getAttributeCategories = (isGoalkeeper: boolean) =>
  isGoalkeeper
    ? [GOALKEEPER_ATTRIBUTE_CATEGORY]
    : OUTFIELD_ATTRIBUTE_CATEGORIES;

export const getCategoryAverage = (
  rating: PlayerRating,
  category: PlayerAttributeCategory,
) =>
  Math.round(
    category.attributes.reduce((sum, { key }) => sum + rating[key], 0) /
      category.attributes.length,
  );

export const getRadarValues = (rating: PlayerRating) =>
  Object.fromEntries(
    OUTFIELD_ATTRIBUTE_CATEGORIES.map((category) => [
      category.key,
      getCategoryAverage(rating, category),
    ]),
  ) as Record<RadarKey, number>;

// Barras do hero: médias dos 6 grupos na linha, atributos de goleiro no gol.
export const getRatingHighlights = (
  rating: PlayerRating,
  isGoalkeeper: boolean,
) =>
  isGoalkeeper
    ? GOALKEEPER_ATTRIBUTE_CATEGORY.attributes.map(({ key, label }) => ({
        label,
        value: rating[key],
      }))
    : OUTFIELD_ATTRIBUTE_CATEGORIES.map((category) => ({
        label: category.label,
        value: getCategoryAverage(rating, category),
      }));
