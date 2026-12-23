import type { SlotDepth } from './build-lineup-depth';

export type DepthDropTone = 'success' | 'warning' | 'critical';

// Quanto o time perde trocando o titular pelo reserva: até 3 tranquilo,
// de 4 a 6 atenção, 7+ é buraco no elenco.
export const getDepthDropTone = (drop: number): DepthDropTone => {
  if (drop <= 3) return 'success';
  if (drop <= 6) return 'warning';
  return 'critical';
};

const DEPTH_DROP_BORDER_CLASS: Record<DepthDropTone, string> = {
  success: 'border-success',
  warning: 'border-warning',
  critical: 'border-critical',
};

const DEPTH_DROP_TEXT_CLASS: Record<DepthDropTone, string> = {
  success: 'text-success',
  warning: 'text-warning',
  critical: 'text-critical',
};

export const getDepthDropBorderClassName = (drop: number) =>
  DEPTH_DROP_BORDER_CLASS[getDepthDropTone(drop)];

export const getDepthDropTextClassName = (drop: number) =>
  DEPTH_DROP_TEXT_CLASS[getDepthDropTone(drop)];

// Queda do titular pro reserva na posição; null se a vaga está sem titular.
export const getSlotDrop = (slot: SlotDepth, reserveOverall: number) =>
  slot.starterOverall === null ? null : slot.starterOverall - reserveOverall;

export const formatDepthDrop = (drop: number) => {
  if (drop > 0) return `−${drop}`;
  if (drop < 0) return `+${-drop}`;
  return '0';
};
