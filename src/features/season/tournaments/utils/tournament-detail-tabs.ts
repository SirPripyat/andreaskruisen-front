import type { TournamentFormat } from '../types';

export const TOURNAMENT_DETAIL_TABS = [
  'groups',
  'knockout',
  'matches',
  'scorers',
  'assists',
  'mvp',
] as const;

export type TournamentDetailTab = (typeof TOURNAMENT_DETAIL_TABS)[number];

export type TournamentDetailTabOption = {
  value: TournamentDetailTab;
  label: string;
};

const GROUP_TAB_LABELS: Partial<Record<TournamentFormat, string>> = {
  LEAGUE: 'Tabela',
  GROUP_STAGE_KNOCKOUT: 'Grupos',
  CHAMPIONS: 'Fase de liga',
};

const COMMON_TABS: TournamentDetailTabOption[] = [
  { value: 'matches', label: 'Jogos' },
  { value: 'scorers', label: 'Artilheiros' },
  { value: 'assists', label: 'Assistências' },
];

const KNOCKOUT_TAB: TournamentDetailTabOption = {
  value: 'knockout',
  label: 'Mata-mata',
};

const MVP_TAB: TournamentDetailTabOption = { value: 'mvp', label: 'Craque' };

// A aba Craque (eleição do melhor jogador) só existe depois do encerramento.
export const getTournamentDetailTabs = (
  format: TournamentFormat,
  isFinished: boolean,
): TournamentDetailTabOption[] => {
  const groupLabel = GROUP_TAB_LABELS[format];

  return [
    ...(groupLabel
      ? [
          {
            value: 'groups',
            label: groupLabel,
          } satisfies TournamentDetailTabOption,
        ]
      : []),
    ...(format !== 'LEAGUE' ? [KNOCKOUT_TAB] : []),
    ...COMMON_TABS,
    ...(isFinished ? [MVP_TAB] : []),
  ];
};
