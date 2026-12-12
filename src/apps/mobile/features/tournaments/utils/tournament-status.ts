import type {
  Tournament,
  TournamentFormat,
} from '@/features/season/tournaments';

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

// Versão curta dos rótulos pra caber numa linha do card mobile.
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
