export type SectorAverage = {
  sector: string;
  average: number | null;
};

export const formatAverage = (average: number | null) =>
  average === null ? '—' : Math.round(average);
