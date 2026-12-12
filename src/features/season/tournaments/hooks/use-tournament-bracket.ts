import { useMemo } from 'react';
import { type MatchesByPhase, nextPowerOfTwo } from '../api';
import { getMatchStatus } from '../components/match-card/match-status';
import type {
  BracketRound,
  BracketSlot,
  BracketSlotSide,
  Tournament,
} from '../types';
import { useTournament } from './use-tournament';
import { useTournamentAllMatches } from './use-tournament-all-matches';

const UNDEFINED_LABEL = 'A definir';

const unknownSide: BracketSlotSide = { team: null, label: UNDEFINED_LABEL };

// Espelha knockoutRoundName do back (generate-tournament-phase.utils).
const KNOCKOUT_ROUND_NAMES: Record<number, string> = {
  2: 'Final',
  4: 'Semifinal',
  8: 'Quartas de final',
  16: 'Oitavas de final',
};

const knockoutRoundName = (slotsCount: number, order: number): string =>
  KNOCKOUT_ROUND_NAMES[slotsCount * 2] ?? `${order}ª rodada`;

const isHiddenSlot = (slot: BracketSlot) => slot.kind === 'bye';

// Quem sai de uma vaga pra rodada seguinte: o vencedor (ou o time do bye)
// quando já decidido; senão, só o rótulo.
const advancingSide = (slot: BracketSlot): BracketSlotSide => {
  if (slot.kind === 'bye') return slot.side;
  if (slot.kind === 'projected') return unknownSide;

  const { match } = slot;
  const status = getMatchStatus(match);
  if (status.homeWinner)
    return { team: match.homeTeam, label: match.homeTeam.name };
  if (status.awayWinner && match.awayTeam)
    return { team: match.awayTeam, label: match.awayTeam.name };

  return unknownSide;
};

const toSlot = (match: MatchesByPhase['matches'][number]): BracketSlot =>
  match.awayTeam === null
    ? {
        kind: 'bye',
        key: match.id,
        side: { team: match.homeTeam, label: match.homeTeam.name },
      }
    : { kind: 'match', key: match.id, match };

// Casa adjacente (ver advanceKnockoutRound no back): o vencedor da vaga 2i
// e o da 2i+1 se enfrentam na vaga i da rodada seguinte.
const projectNextSlots = (
  previous: BracketSlot[],
  roundKey: string,
): BracketSlot[] =>
  Array.from({ length: Math.ceil(previous.length / 2) }, (_, index) => {
    const first = previous[index * 2];
    const second = previous[index * 2 + 1];
    const key = `${roundKey}-${index}`;

    if (!second) return { kind: 'bye', key, side: advancingSide(first) };

    return {
      kind: 'projected',
      key,
      home: advancingSide(first),
      away: advancingSide(second),
    };
  });

// Playoff do CHAMPIONS (espelha buildLeaguePhaseQualifiersBracket no back):
// 1º–4º com bye, 5º–12º se enfrentando.
const championsPlayoffSlots = (): BracketSlot[] => {
  const seed = (position: number): BracketSlotSide => ({
    team: null,
    label: `${position}º da liga`,
  });
  const bye = (position: number): BracketSlot => ({
    kind: 'bye',
    key: `playoff-bye-${position}`,
    side: seed(position),
  });
  const tie = (home: number, away: number): BracketSlot => ({
    kind: 'projected',
    key: `playoff-${home}x${away}`,
    home: seed(home),
    away: seed(away),
  });

  return [
    bye(1),
    tie(8, 9),
    bye(4),
    tie(5, 12),
    bye(3),
    tie(6, 11),
    bye(2),
    tie(7, 10),
  ];
};

// 1ª rodada do mata-mata do GROUP_STAGE_KNOCKOUT (espelha o posicionamento
// dos byes de buildGroupStageQualifiersBracket no back).
const groupStageFirstRoundSlots = (qualifiers: number): BracketSlot[] => {
  const bracketSize = nextPowerOfTwo(qualifiers);
  const byeCount = bracketSize - qualifiers;
  const slotCount = bracketSize / 2;
  const slotIsBye = new Array<boolean>(slotCount).fill(false);
  let assigned = 0;

  for (let pair = 0; pair < Math.floor(slotCount / 2); pair++) {
    if (assigned >= byeCount) break;
    slotIsBye[pair * 2] = true;
    assigned++;
  }
  for (let slot = 1; slot < slotCount && assigned < byeCount; slot += 2) {
    if (slotIsBye[slot]) continue;
    slotIsBye[slot] = true;
    assigned++;
  }

  return slotIsBye.map((isBye, index) =>
    isBye
      ? { kind: 'bye', key: `first-${index}`, side: unknownSide }
      : {
          kind: 'projected',
          key: `first-${index}`,
          home: unknownSide,
          away: unknownSide,
        },
  );
};

type RoundDraft = Omit<BracketRound, 'weights' | 'isFinal'> & {
  order: number;
};

// 1ª rodada de mata-mata quando o torneio ainda está na fase de grupos/liga
// e o back ainda não gerou nenhuma fase eliminatória.
const buildFirstRoundDraft = (
  tournament: Tournament,
  phases: MatchesByPhase[],
): RoundDraft | null => {
  const groupPhase = phases.find(({ phase }) => phase.type === 'GROUP');
  const order = (groupPhase?.phase.order ?? 1) + 1;

  if (tournament.format === 'CHAMPIONS')
    return {
      key: 'projected-first',
      name: 'Playoff',
      order,
      slots: championsPlayoffSlots(),
    };

  if (tournament.format !== 'GROUP_STAGE_KNOCKOUT') return null;
  if (!groupPhase || !tournament.qualifiersPerGroup) return null;

  const groupsCount = new Set(
    groupPhase.matches.map((match) => match.groupLabel).filter(Boolean),
  ).size;
  const qualifiers = groupsCount * tournament.qualifiersPerGroup;
  if (qualifiers < 2) return null;

  const slots = groupStageFirstRoundSlots(qualifiers);

  return {
    key: 'projected-first',
    name: knockoutRoundName(slots.length, order),
    order,
    slots,
  };
};

// Peso vertical de cada vaga: na 1ª rodada, 1 por card visível (bye não é
// desenhado, então vale 0 — a não ser que o par inteiro seja bye, aí cada
// um vale 0,5 pra vaga seguinte não ficar sem altura). Daí em diante, a
// vaga i vale a soma das vagas 2i e 2i+1 da rodada anterior.
const computeWeights = (rounds: RoundDraft[]): number[][] => {
  const weights: number[][] = [];

  rounds.forEach((round, roundIndex) => {
    if (roundIndex === 0) {
      weights.push(
        round.slots.map((slot, index) => {
          if (!isHiddenSlot(slot)) return 1;
          const sibling = round.slots[index % 2 === 0 ? index + 1 : index - 1];
          return sibling && !isHiddenSlot(sibling) ? 0 : 0.5;
        }),
      );
      return;
    }

    const previous = weights[roundIndex - 1];
    weights.push(
      round.slots.map(
        (_, index) =>
          (previous[index * 2] ?? 0) + (previous[index * 2 + 1] ?? 0),
      ),
    );
  });

  return weights;
};

// Chaveamento completo, da 1ª fase eliminatória até a final: as rodadas já
// geradas vêm com as partidas reais (placares, pênaltis…) e as seguintes são
// projetadas com quem já avançou (vencedor decidido ou bye) ou "A definir".
export const useTournamentBracket = (
  tournamentId: string | undefined,
): {
  rounds: BracketRound[];
  isPending: boolean;
} => {
  const { data: tournament, isPending: isTournamentPending } =
    useTournament(tournamentId);
  const { phases, isPending: isMatchesPending } =
    useTournamentAllMatches(tournamentId);

  const rounds = useMemo(() => {
    if (!tournament || tournament.format === 'LEAGUE') return [];

    const drafts: RoundDraft[] = phases
      .filter(({ phase }) => phase.type === 'KNOCKOUT')
      .sort((a, b) => a.phase.order - b.phase.order)
      .map(({ phase, matches }) => ({
        key: phase.id,
        name: phase.name,
        order: phase.order,
        slots: matches.map(toSlot),
      }));

    if (drafts.length === 0) {
      const first = buildFirstRoundDraft(tournament, phases);
      if (first) drafts.push(first);
    }

    let last: RoundDraft | undefined = drafts[drafts.length - 1];
    while (last && last.slots.length > 1) {
      const order: number = last.order + 1;
      const key: string = `projected-${order}`;
      const slots = projectNextSlots(last.slots, key);
      last = {
        key,
        name: knockoutRoundName(slots.length, order),
        order,
        slots,
      };
      drafts.push(last);
    }

    const weights = computeWeights(drafts);

    return drafts.map(
      (draft, index): BracketRound => ({
        key: draft.key,
        name: draft.name,
        isFinal: index === drafts.length - 1 && draft.slots.length === 1,
        slots: draft.slots,
        weights: weights[index],
      }),
    );
  }, [tournament, phases]);

  return { rounds, isPending: isTournamentPending || isMatchesPending };
};
