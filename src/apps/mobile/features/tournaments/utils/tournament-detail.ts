import type {
  TournamentDetailTab,
  TournamentFormat,
} from '@/features/season/tournaments';
import type { TournamentStatus } from './tournament-status';

// Mesmo ícone do card da lista: vermelho ao vivo, neutro não iniciado,
// dourado encerrado.
export const TOURNAMENT_STATUS_TILE_CLASSES: Record<TournamentStatus, string> =
  {
    live: 'bg-accent-surface text-accent',
    pending: 'bg-muted text-muted-foreground',
    done: 'bg-warning-surface text-value',
  };

export type TournamentDetailTabOption = {
  value: TournamentDetailTab;
  label: string;
};

const GROUP_TAB_LABELS: Partial<Record<TournamentFormat, string>> = {
  LEAGUE: 'Tabela',
  GROUP_STAGE_KNOCKOUT: 'Grupos',
  CHAMPIONS: 'Fase de liga',
};

// Liga não tem mata-mata; mata-mata puro não tem tabela — o resto vale pra
// todo formato. A primeira aba é a padrão e a que mostra o resumo.
export const getTournamentDetailTabs = (
  format: TournamentFormat,
): TournamentDetailTabOption[] => {
  const groupLabel = GROUP_TAB_LABELS[format];

  return [
    ...(groupLabel ? [{ value: 'groups' as const, label: groupLabel }] : []),
    ...(format === 'LEAGUE'
      ? []
      : [
          {
            value: 'knockout' as const,
            label: format === 'KNOCKOUT' ? 'Chaveamento' : 'Mata-mata',
          },
        ]),
    { value: 'matches', label: 'Jogos' },
    { value: 'scorers', label: 'Artilheiros' },
    { value: 'assists', label: 'Assistências' },
  ];
};

const SHORT_PHASE_NAMES: Record<string, string> = {
  'Oitavas de final': 'Oitavas',
  'Quartas de final': 'Quartas',
  Semifinal: 'Semi',
};

// Rótulo curto pra caber em chips e no stepper de fases.
export const getShortPhaseName = (name: string) =>
  SHORT_PHASE_NAMES[name] ?? name;
