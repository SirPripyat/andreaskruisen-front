import type { MvpCandidate } from '../types';

// Espelha MVP_INDEX_WEIGHTS do backend — só pra exibição do cálculo.
export const MVP_INDEX_RULES = [
  { label: 'Gol', points: '3' },
  { label: 'Assistência', points: '2' },
  { label: 'Gol/assist. no mata-mata', points: '+1' },
  { label: 'Sem sofrer gol · GOL/ZAG titular', points: '2' },
  { label: 'Campeão', points: '+5' },
  { label: 'Vice', points: '+3' },
] as const;

export type MvpIndexPart = { label: string; points: string };

const plural = (count: number, singular: string, pluralLabel: string) =>
  `${count} ${count === 1 ? singular : pluralLabel}`;

// Composição do índice de um jogador, só com o que pontuou.
export const getMvpIndexParts = (candidate: MvpCandidate): MvpIndexPart[] =>
  [
    candidate.goals > 0 && {
      label: plural(candidate.goals, 'gol', 'gols'),
      points: `+${candidate.goals * 3}`,
    },
    candidate.assists > 0 && {
      label: plural(candidate.assists, 'assistência', 'assistências'),
      points: `+${candidate.assists * 2}`,
    },
    candidate.knockoutContributions > 0 && {
      label: `${candidate.knockoutContributions} no mata-mata`,
      points: `+${candidate.knockoutContributions}`,
    },
    candidate.cleanSheets > 0 && {
      label: plural(
        candidate.cleanSheets,
        'jogo sem sofrer gol',
        'jogos sem sofrer gol',
      ),
      points: `+${candidate.cleanSheets * 2}`,
    },
    candidate.isChampion && { label: 'Campeão', points: '+5' },
    candidate.isRunnerUp && { label: 'Vice', points: '+3' },
  ].filter((part): part is MvpIndexPart => !!part);
