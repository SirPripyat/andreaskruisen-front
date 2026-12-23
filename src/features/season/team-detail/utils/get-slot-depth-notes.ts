import type { SlotDepth } from './build-lineup-depth';

// Avisos de profundidade de uma vaga, em texto: reserva improvisado que
// rende mais em outra posição e vaga sem reserva de ofício suficiente.
export const getSlotDepthNotes = (slot: SlotDepth): string[] => {
  const improvisedNotes = slot.improvised.map((reserve) => {
    const base = `${reserve.player.name} entra aqui improvisado: rende ${reserve.bestOverall} como ${reserve.bestPosition}, mas cai para ${reserve.overall} na ${slot.depthPosition}.`;
    return reserve.isBestPositionMissing
      ? `${base} A formação atual não tem ${reserve.bestPosition}.`
      : base;
  });

  if (slot.naturalReserveCount >= 2) return improvisedNotes;

  const thinNote =
    slot.naturalReserveCount === 0
      ? `Nenhum reserva joga de ${slot.depthPosition} de ofício.`
      : `Só 1 reserva joga de ${slot.depthPosition} de ofício.`;

  return [...improvisedNotes, thinNote];
};
