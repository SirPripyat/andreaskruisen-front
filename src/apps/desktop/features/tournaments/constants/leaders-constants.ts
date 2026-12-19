export type LeaderKind = 'goals' | 'assists';

export const LEADER_KIND_CONFIG: Record<
  LeaderKind,
  { title: string; kicker: string; unit: string; empty: string }
> = {
  goals: {
    title: 'Artilharia',
    kicker: 'Artilheiro',
    unit: 'gols',
    empty: 'Nenhum gol registrado ainda.',
  },
  assists: {
    title: 'Assistências',
    kicker: 'Líder de assistências',
    unit: 'assist.',
    empty: 'Nenhuma assistência registrada ainda.',
  },
};

// Campos dos filtros: cinza elevado com borda forte, no lugar do preto do
// Input padrão.
export const LEADERS_FIELD_CLASS =
  'h-10 rounded-[10px] border-border-strong bg-muted hover:border-muted-foreground';
