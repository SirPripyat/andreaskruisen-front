export type LeaderKind = 'goals' | 'assists';

export const LEADER_KIND_CONFIG: Record<
  LeaderKind,
  {
    title: string;
    kicker: string;
    unit: string;
    empty: string;
    card: string;
    tone: string;
    ring: string;
    bar: string;
  }
> = {
  goals: {
    title: 'Artilharia',
    kicker: 'Artilheiro',
    unit: 'gols',
    empty: 'Nenhum gol registrado ainda.',
    card: 'border-value/45 bg-warning-surface/60',
    tone: 'text-value',
    ring: 'border-value',
    bar: 'bg-value',
  },
  assists: {
    title: 'Assistências',
    kicker: 'Líder de assistências',
    unit: 'assist.',
    empty: 'Nenhuma assistência registrada ainda.',
    card: 'border-info/45 bg-info-surface',
    tone: 'text-info',
    ring: 'border-info',
    bar: 'bg-info',
  },
};
