import type { TournamentFormat } from '@/features/season/tournaments';

export type HallOfFameMetric = 'scorers' | 'assists';

export const HALL_OF_FAME_METRICS: {
  value: HallOfFameMetric;
  label: string;
}[] = [
  { value: 'scorers', label: 'Artilheiros' },
  { value: 'assists', label: 'Assistências' },
];

// Versão curta pros chips (o label canônico de "Grupos" não cabe no mobile).
export const HALL_OF_FAME_FORMAT_LABELS: Record<TournamentFormat, string> = {
  LEAGUE: 'Liga',
  KNOCKOUT: 'Mata-mata',
  GROUP_STAGE_KNOCKOUT: 'Grupos + mata-mata',
  CHAMPIONS: 'Champions',
};

type MetricConfig = {
  title: string;
  kicker: string;
  unit: string;
  empty: string;
  card: string;
  divider: string;
  tone: string;
  ring: string;
  badge: string;
  bar: string;
};

// Dourado pra gols, azul pra assistências — mesmo código da aba de líderes
// do torneio.
export const HALL_OF_FAME_METRIC_CONFIG: Record<
  HallOfFameMetric,
  MetricConfig
> = {
  scorers: {
    title: 'Artilharia',
    kicker: 'Artilheiro',
    unit: 'gols',
    empty: 'Nenhum gol registrado',
    card: 'border-value/45 bg-warning-surface/60',
    divider: 'border-value/30 divide-value/30',
    tone: 'text-value',
    ring: 'border-value',
    badge: 'bg-value',
    bar: 'bg-value',
  },
  assists: {
    title: 'Assistências',
    kicker: 'Líder de assistências',
    unit: 'assist.',
    empty: 'Nenhuma assistência registrada',
    card: 'border-info/45 bg-info-surface',
    divider: 'border-info/30 divide-info/30',
    tone: 'text-info',
    ring: 'border-info',
    badge: 'bg-info',
    bar: 'bg-info',
  },
};
