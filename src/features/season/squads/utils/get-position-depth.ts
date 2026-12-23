import type { RosterPlayer } from '../types';
import { getOverallAtPosition } from './get-overall-at-position';

export type DepthCandidate = {
  player: RosterPlayer;
  // Overall NA posição consultada, não o overall genérico do jogador.
  overall: number;
  // false = improvisado: a posição não está entre as cadastradas pra ele.
  isNatural: boolean;
};

export const isNaturalAt = (player: RosterPlayer, position: string) =>
  player.positions.some((item) => item.position === position);

// Melhor posição cadastrada do jogador (a de maior overall entre as que ele
// joga de verdade) — é o que diz quanto ele "perde" quando improvisa.
export const getBestNaturalPosition = (player: RosterPlayer) =>
  player.positions
    .map((item) => ({
      position: item.position,
      overall: Math.round(getOverallAtPosition(player, item.position)),
    }))
    .sort((a, b) => b.overall - a.overall)[0] ?? null;

// Fila de quem entra numa posição: todos os candidatos ordenados pelo
// overall naquela posição — improvisados inclusive, porque é assim que o
// jogo escolhe quem entra; o empate fica com quem é da posição.
export const getPositionDepth = (
  candidates: RosterPlayer[],
  position: string,
): DepthCandidate[] =>
  candidates
    .map((player) => ({
      player,
      overall: Math.round(getOverallAtPosition(player, position)),
      isNatural: isNaturalAt(player, position),
    }))
    .sort(
      (a, b) =>
        b.overall - a.overall || Number(b.isNatural) - Number(a.isNatural),
    );
