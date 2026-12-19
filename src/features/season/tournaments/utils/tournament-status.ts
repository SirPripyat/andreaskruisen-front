import type { Tournament, TournamentFormat } from '../types';

export type TournamentStatus = 'live' | 'pending' | 'done';

export type TournamentStatusFilterValue = 'all' | TournamentStatus;

export const TOURNAMENT_STATUS_SECTIONS: {
  status: TournamentStatus;
  title: string;
}[] = [
  { status: 'live', title: 'Em andamento' },
  { status: 'pending', title: 'Não iniciados' },
  { status: 'done', title: 'Encerrados' },
];

export const TOURNAMENT_STATUS_FILTERS: {
  value: TournamentStatusFilterValue;
  label: string;
}[] = [
  { value: 'all', label: 'Todos' },
  ...TOURNAMENT_STATUS_SECTIONS.map(({ status, title }) => ({
    value: status,
    label: title,
  })),
];

// Versão curta dos rótulos pra caber numa linha de card.
export const TOURNAMENT_FORMAT_SHORT_LABELS: Record<TournamentFormat, string> =
  {
    LEAGUE: 'Liga',
    KNOCKOUT: 'Mata-mata',
    GROUP_STAGE_KNOCKOUT: 'Grupos + mata-mata',
    CHAMPIONS: 'Champions',
  };

export const getTournamentStatus = (
  tournament: Tournament,
): TournamentStatus => {
  if (tournament.finishedAt) return 'done';
  if (tournament.currentPhase) return 'live';
  return 'pending';
};

export const TOURNAMENT_STATUS_LABELS: Record<TournamentStatus, string> = {
  live: 'Em andamento',
  pending: 'Não iniciado',
  done: 'Encerrado',
};

// Pílula de situação (menu de ações, modal de exclusão).
export const TOURNAMENT_STATUS_PILL_CLASSES: Record<TournamentStatus, string> =
  {
    live: 'bg-success-surface text-success',
    pending: 'bg-warning-surface text-warning',
    done: 'bg-border text-muted-foreground',
  };

// Chip de situação em destaque (cabeçalho do detalhe, rodapé do card):
// vermelho ao vivo, tracejado não iniciado, dourado encerrado.
export const TOURNAMENT_STATUS_CHIP_CLASSES: Record<TournamentStatus, string> =
  {
    live: 'bg-accent-surface text-accent',
    pending: 'border border-border-strong border-dashed text-muted-foreground',
    done: 'bg-warning-surface text-value',
  };

// Ícone do torneio por situação: vermelho ao vivo, neutro não iniciado,
// dourado encerrado.
export const TOURNAMENT_STATUS_TILE_CLASSES: Record<TournamentStatus, string> =
  {
    live: 'bg-accent-surface text-accent',
    pending: 'bg-muted text-muted-foreground',
    done: 'bg-warning-surface text-value',
  };
