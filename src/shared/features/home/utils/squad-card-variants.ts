import type { ComponentType } from 'react';
import { SectorBars, SectorTiles } from '../components/dashboard-squad-card';
import type { DashboardSquad } from '../types';
import type { SectorAverage } from './sector-average';

export type SquadCardVariant = 'bars' | 'tiles';

type SquadCardVariantConfig = {
  Sectors: ComponentType<{ sectors: SectorAverage[] }>;
  getSubtitle: (squad: DashboardSquad) => string;
  showStartersAverage: boolean;
};

export const SQUAD_CARD_VARIANTS: Record<
  SquadCardVariant,
  SquadCardVariantConfig
> = {
  bars: {
    Sectors: SectorBars,
    getSubtitle: (squad) => `${squad.playerCount} jogadores`,
    showStartersAverage: true,
  },
  tiles: {
    Sectors: SectorTiles,
    getSubtitle: (squad) =>
      `${squad.playerCount} jogadores · média ${squad.startersAverageOverall ?? '—'}`,
    showStartersAverage: false,
  },
};
