import {
  type DepthCandidate,
  type Formation,
  getBestNaturalPosition,
  getOverallAtPosition,
  getPositionDepth,
  isNaturalAt,
  type RosterPlayer,
} from '@/features/season/squads';
import { getPositionGroup, type PositionGroup } from '@/lib';
import {
  buildPitchSlots,
  type PitchSlot,
} from '../components/team-lineup-pitch/pitch-layout';

export const RESERVES_PER_SLOT = 2;

// Reserva improvisado que rende mais na posição dele do que na vaga.
export type ImprovisedReserve = {
  player: RosterPlayer;
  overall: number;
  bestPosition: string;
  bestOverall: number;
  // A melhor posição dele nem existe na formação atual.
  isBestPositionMissing: boolean;
};

export type SlotDepth = PitchSlot & {
  key: string;
  // Posição em que a fila é montada: a do titular, ou a da vaga se vazia.
  depthPosition: string;
  starterOverall: number | null;
  reserves: DepthCandidate[];
  // Quantos reservas do banco jogam de ofício nessa posição.
  naturalReserveCount: number;
  improvised: ImprovisedReserve[];
};

export type SectorDepth = {
  group: PositionGroup;
  starterAverage: number;
  reserveAverage: number | null;
};

export type OutOfFormationPlayer = {
  player: RosterPlayer;
  position: string;
  overall: number;
  // Vagas em que ele aparece entre os reservas imediatos (improvisado).
  coveredPositions: string[];
};

export type LineupDepth = {
  slots: SlotDepth[];
  sectors: SectorDepth[];
  reserveAverage: number | null;
  outOfFormation: OutOfFormationPlayer[];
};

const SECTOR_ORDER: PositionGroup[] = ['GOL', 'DEF', 'MID', 'ATT'];

const average = (values: number[]) =>
  values.length === 0
    ? null
    : values.reduce((sum, value) => sum + value, 0) / values.length;

// Profundidade da escalação: pra cada vaga do campo, os reservas imediatos
// (ver getPositionDepth), a média por setor titular × 1º reserva e os
// reservas que não têm nenhuma posição cadastrada na formação atual.
export const buildLineupDepth = (
  starters: RosterPlayer[],
  bench: RosterPlayer[],
  formation: Formation | null,
): LineupDepth => {
  const pitchSlots = buildPitchSlots(starters, formation);
  const formationPositions = new Set<string>(
    pitchSlots.map((slot) => slot.player?.position ?? slot.position),
  );

  const slots: SlotDepth[] = pitchSlots.map((slot, index) => {
    const depthPosition = slot.player?.position ?? slot.position;
    const reserves = getPositionDepth(bench, depthPosition).slice(
      0,
      RESERVES_PER_SLOT,
    );

    const improvised = reserves.flatMap((reserve) => {
      if (reserve.isNatural) return [];
      const best = getBestNaturalPosition(reserve.player);
      if (!best || best.overall <= reserve.overall) return [];

      return [
        {
          player: reserve.player,
          overall: reserve.overall,
          bestPosition: best.position,
          bestOverall: best.overall,
          isBestPositionMissing: !formationPositions.has(best.position),
        },
      ];
    });

    return {
      ...slot,
      key: slot.player?.id ?? `empty-${index}`,
      depthPosition,
      starterOverall: slot.player
        ? Math.round(getOverallAtPosition(slot.player, depthPosition))
        : null,
      reserves,
      naturalReserveCount: bench.filter((player) =>
        isNaturalAt(player, depthPosition),
      ).length,
      improvised,
    };
  });

  const sectors = SECTOR_ORDER.flatMap((group) => {
    const groupSlots = slots.filter(
      (slot) => getPositionGroup(slot.depthPosition) === group,
    );
    const starterAverage = average(
      groupSlots.flatMap((slot) =>
        slot.starterOverall === null ? [] : [slot.starterOverall],
      ),
    );
    if (starterAverage === null) return [];

    return [
      {
        group,
        starterAverage,
        reserveAverage: average(
          groupSlots.flatMap((slot) =>
            slot.reserves[0] ? [slot.reserves[0].overall] : [],
          ),
        ),
      },
    ];
  });

  const outOfFormation = bench
    .filter(
      (player) =>
        player.positions.length > 0 &&
        !player.positions.some((item) => formationPositions.has(item.position)),
    )
    .flatMap((player) => {
      const best = getBestNaturalPosition(player);
      if (!best) return [];

      const coveredPositions = [
        ...new Set(
          slots
            .filter((slot) =>
              slot.reserves.some((reserve) => reserve.player.id === player.id),
            )
            .map((slot) => slot.depthPosition),
        ),
      ];

      return [{ player, ...best, coveredPositions }];
    })
    .sort((a, b) => b.overall - a.overall);

  return {
    slots,
    sectors,
    reserveAverage: average(
      slots.flatMap((slot) =>
        slot.reserves[0] ? [slot.reserves[0].overall] : [],
      ),
    ),
    outOfFormation,
  };
};
