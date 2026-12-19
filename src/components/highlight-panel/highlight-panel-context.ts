import { createContext, use } from 'react';

export type HighlightPanelTone = 'accent' | 'neutral' | 'gold';

export const HighlightPanelContext =
  createContext<HighlightPanelTone>('accent');

export const useHighlightPanelTone = () => use(HighlightPanelContext);

// Cor do texto secundário (kicker, dica, ícone) em cada tom.
export const HIGHLIGHT_PANEL_SUBTLE: Record<HighlightPanelTone, string> = {
  accent: 'text-white/80',
  neutral: 'text-muted-foreground',
  gold: 'text-accent-foreground/80',
};
