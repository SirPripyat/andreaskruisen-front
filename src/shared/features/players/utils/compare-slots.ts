// Identidade visual de cada vaga da comparação (A, B, C): mesma cor em
// marcadores, barras, destaques e no traço do radar.
export type CompareSlotStyle = {
  letter: string;
  markerClass: string;
  fillClass: string;
  bestClass: string;
  ringClass: string;
  stroke: string;
  dash?: string;
};

export const COMPARE_SLOT_STYLES: CompareSlotStyle[] = [
  {
    letter: 'A',
    markerClass: 'bg-accent text-accent-foreground',
    fillClass: 'bg-accent',
    bestClass: 'bg-accent/18',
    ringClass: 'ring-accent',
    stroke: 'var(--color-accent)',
  },
  {
    letter: 'B',
    markerClass: 'bg-info text-accent-foreground',
    fillClass: 'bg-info',
    bestClass: 'bg-info/18',
    ringClass: 'ring-info',
    stroke: 'var(--color-info)',
    dash: '6 4',
  },
  {
    letter: 'C',
    markerClass: 'bg-value text-accent-foreground',
    fillClass: 'bg-value',
    bestClass: 'bg-value/18',
    ringClass: 'ring-value',
    stroke: 'var(--color-value)',
    dash: '1.5 4',
  },
];
