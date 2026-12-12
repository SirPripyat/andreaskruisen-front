import type { PositionCode } from '@/features/admin/players';
import type { Formation, RosterPlayer } from '@/features/season/squads';
import { FORMATION_LAYOUTS, type FormationSlot } from './formation-layouts';
import { FORMATION_SLOT_TEMPLATES } from './formation-slot-templates';
import { PITCH_HEIGHT, PITCH_WIDTH } from './pitch-dimensions';

// player: null = slot vazio (sem titular ali) — ainda assim tem uma posição
// definida, pra poder ser rotulado no campo e servir de alvo de drop (ver
// matchToFormationLayout) quando o elenco tem menos jogadores que a
// formação pede.
export type PitchSlot = {
  player: RosterPlayer | null;
  position: PositionCode;
  x: number;
  y: number;
};

// Linha vertical de cada posição no campo (0 = goleiro, maior = mais ofensivo).
// Usada como "dica" de onde um jogador naturalmente fica, tanto no layout
// genérico (quando a formação é desconhecida) quanto para encaixar cada
// titular no slot mais próximo do layout específico da formação — e também
// pra rotular os slots da formação com uma posição (ver assignSlotPositions).
const POSITION_LINE: Record<string, number> = {
  GOL: 0,
  LE: 1,
  ZAG: 1,
  LD: 1,
  VOL: 2,
  MC: 3,
  MD: 3,
  ME: 3,
  MEI: 4,
  PE: 5,
  ATA: 5,
  PD: 5,
};

// Posição sem entrada em POSITION_LINE (ex: sigla nova do SoFIFA) cai no meio-campo.
const DEFAULT_LINE = 3;
const LINE_COUNT = 6;

// Coluna horizontal de cada posição (visão de trás do goleiro: esquerda do
// time = esquerda da tela). Quem não está aqui fica centralizado.
const POSITION_COLUMN: Record<string, number> = {
  LE: 0,
  ME: 0,
  PE: 0,
  LD: 1,
  MD: 1,
  PD: 1,
};
const DEFAULT_COLUMN = 0.5;

// Frações da área jogável no desenho original (canvas 500x700) — aplicadas
// aqui para manter as mesmas margens relativas se PITCH_WIDTH/HEIGHT mudar.
const PITCH_BOUNDS = {
  top: PITCH_HEIGHT * (170 / 700),
  bottom: PITCH_HEIGHT * (600 / 700),
  left: PITCH_WIDTH * (60 / 500),
  right: PITCH_WIDTH * (440 / 500),
};

// ---------------------------------------------------------------------------
// Layout por formação
//
// A disposição dos 10 jogadores de linha (fora o goleiro, que fica sempre
// centralizado no fundo) de cada formação vem de ./formation-layouts —
// edite esse arquivo diretamente pra ajustar qualquer formação, sem mexer
// neste arquivo. Cada slot é { line, column } de 0 a 1:
//   - line:   0 = linha de fundo (perto do próprio gol), 1 = ataque.
//   - column: 0 = extrema esquerda (visão de trás do goleiro), 1 = direita.
// A formação não precisa ter todos os 10 slots nem vir na mesma ordem dos
// titulares: cada titular é encaixado no slot livre mais próximo da sua
// posição natural (ver matchToFormationLayout), e o que sobra vira slot
// vazio — nunca descartado, pra sempre mostrar os 11 lugares da formação
// (como o editor de escalação do FIFA). Uma formação sem entrada em
// FORMATION_LAYOUTS cai no agrupamento genérico por linha/coluna
// (buildGenericSlots), que não tem como sintetizar slots vazios.
// ---------------------------------------------------------------------------

const naturalSlot = (player: RosterPlayer): FormationSlot => {
  const line = POSITION_LINE[player.position] ?? DEFAULT_LINE;
  return {
    line: line / (LINE_COUNT - 1),
    column: POSITION_COLUMN[player.position] ?? DEFAULT_COLUMN,
  };
};

const anchorForPosition = (position: PositionCode): FormationSlot => {
  const line = POSITION_LINE[position] ?? DEFAULT_LINE;
  return {
    line: line / (LINE_COUNT - 1),
    column: POSITION_COLUMN[position] ?? DEFAULT_COLUMN,
  };
};

const toPixels = (slot: FormationSlot): { x: number; y: number } => {
  return {
    x:
      PITCH_BOUNDS.left +
      slot.column * (PITCH_BOUNDS.right - PITCH_BOUNDS.left),
    y:
      PITCH_BOUNDS.bottom -
      slot.line * (PITCH_BOUNDS.bottom - PITCH_BOUNDS.top),
  };
};

const centerOrSpread = (
  count: number,
  index: number,
  from: number,
  to: number,
): number => {
  if (count === 1) return (from + to) / 2;
  return from + index * ((to - from) / (count - 1));
};

// Agrupamento genérico por linha/coluna, usado quando a formação do time não
// tem entrada em FORMATION_LAYOUTS (ex: dado ainda não migrado). Sem um
// template não dá pra saber quantos slots a formação tem, então aqui só os
// titulares que já existem aparecem — nenhum slot vazio é sintetizado.
const buildGenericSlots = (outfield: RosterPlayer[]): PitchSlot[] => {
  const byLine = new Map<number, RosterPlayer[]>();
  for (const player of outfield) {
    const line = POSITION_LINE[player.position] ?? DEFAULT_LINE;
    byLine.set(line, [...(byLine.get(line) ?? []), player]);
  }

  return Array.from(byLine.entries()).flatMap(([line, linePlayers]) => {
    const y =
      PITCH_BOUNDS.bottom -
      (line / (LINE_COUNT - 1)) * (PITCH_BOUNDS.bottom - PITCH_BOUNDS.top);

    const players = [...linePlayers].sort(
      (a, b) =>
        (POSITION_COLUMN[a.position] ?? DEFAULT_COLUMN) -
        (POSITION_COLUMN[b.position] ?? DEFAULT_COLUMN),
    );

    return players.map((player, playerIndex) => ({
      player,
      position: player.position as PositionCode,
      y,
      x: centerOrSpread(
        players.length,
        playerIndex,
        PITCH_BOUNDS.left,
        PITCH_BOUNDS.right,
      ),
    }));
  });
};

const squaredDistance = (a: FormationSlot, b: FormationSlot): number =>
  (a.line - b.line) ** 2 + (a.column - b.column) ** 2;

const countBits = (mask: number): number => {
  let count = 0;
  for (let rest = mask; rest > 0; rest >>= 1) count += rest & 1;
  return count;
};

// Casamento de custo total mínimo entre as linhas e as colunas de `cost`:
// cada linha recebe no máximo uma coluna distinta e o lado menor é casado por
// inteiro. Retorna, por linha, o índice da coluna escolhida (ou -1).
//
// Precisa ser ótimo no total, não guloso: escolher sempre o par mais próximo
// que sobrou faz uma posição "quase certa" roubar o slot de outra que só
// cabe ali — ex: no 4-3-3 conservador o slot central recuado (line 0.55)
// fica mais perto da âncora do MC (0.6) que da do VOL (0.4), o MC pega ele e
// o VOL vai parar num slot lateral de MC. Resolvido por DP em bitmask sobre
// as colunas — com no máximo 10 slots de linha são ~1k estados, trivial.
const solveAssignment = (cost: number[][]): number[] => {
  const rows = cost.length;
  const cols = rows > 0 ? cost[0].length : 0;

  if (rows > cols) {
    const transposed = Array.from({ length: cols }, (_, col) =>
      cost.map((row) => row[col]),
    );
    const rowToCol = new Array<number>(rows).fill(-1);
    solveAssignment(transposed).forEach((row, col) => {
      if (row >= 0) rowToCol[row] = col;
    });
    return rowToCol;
  }

  const stateCount = 1 << cols;
  const best = new Array<number>(stateCount).fill(Number.POSITIVE_INFINITY);
  const previous = new Array<{ mask: number; col: number } | undefined>(
    stateCount,
  );
  best[0] = 0;

  let finalMask = 0;
  let finalCost = Number.POSITIVE_INFINITY;

  // Cada máscara com k bits = as k primeiras linhas já casadas com essas
  // colunas; toda transição só acende bits, então a ordem crescente basta.
  for (let mask = 0; mask < stateCount; mask++) {
    if (best[mask] === Number.POSITIVE_INFINITY) continue;

    const row = countBits(mask);
    if (row === rows) {
      if (best[mask] < finalCost) {
        finalCost = best[mask];
        finalMask = mask;
      }
      continue;
    }

    for (let col = 0; col < cols; col++) {
      if (mask & (1 << col)) continue;
      const next = mask | (1 << col);
      const value = best[mask] + cost[row][col];
      if (value < best[next]) {
        best[next] = value;
        previous[next] = { mask, col };
      }
    }
  }

  const rowToCol = new Array<number>(rows).fill(-1);
  let mask = finalMask;
  for (let row = rows - 1; row >= 0; row--) {
    const step = previous[mask];
    if (!step) break;
    rowToCol[row] = step.col;
    mask = step.mask;
  }
  return rowToCol;
};

// Rotula cada slot geométrico da formação (FORMATION_LAYOUTS) com a posição
// que ele representa, usando o conjunto de posições verificado do backend
// (FORMATION_SLOT_TEMPLATES) — mesmo casamento de matchToFormationLayout,
// só que no sentido posição -> slot em vez de titular -> slot. É o que
// permite rotular/segmentar um slot mesmo vazio (sem titular ali) e saber
// pra qual posição mandar o PATCH ao soltar alguém nele.
const assignSlotPositions = (
  formation: Formation,
  template: FormationSlot[],
): PositionCode[] => {
  const positions = (FORMATION_SLOT_TEMPLATES[formation] ?? []).filter(
    (position) => position !== 'GOL',
  );
  const anchors = positions.map(anchorForPosition);

  const slotToPosition = solveAssignment(
    template.map((slot) =>
      anchors.map((anchor) => squaredDistance(anchor, slot)),
    ),
  );

  return slotToPosition.map((positionIndex) =>
    positionIndex >= 0 ? positions[positionIndex] : 'MC',
  );
};

// Encaixa cada titular de linha num slot do layout da formação, minimizando
// a distância total entre a posição natural de cada titular e a posição do
// slot (ver solveAssignment — guloso aqui faria o cartão de um jogador
// aparecer no lugar geométrico de outra posição). O que sobra (formação pede
// mais slots do que a quantidade de titulares de linha) vira slot vazio,
// nunca é descartado.
const matchToFormationLayout = (
  outfield: RosterPlayer[],
  template: FormationSlot[],
  slotPositions: PositionCode[],
): PitchSlot[] => {
  const slots = template.map((slot, index) => {
    const position = slotPositions[index];
    return { slot, position, anchor: anchorForPosition(position) };
  });

  const playerToSlot = solveAssignment(
    outfield.map((player) => {
      const hint = naturalSlot(player);
      return slots.map(({ anchor }) => squaredDistance(anchor, hint));
    }),
  );

  const placements = new Map<
    number,
    { position: PositionCode } & FormationSlot
  >();
  playerToSlot.forEach((slotIndex, playerIndex) => {
    if (slotIndex < 0) return;
    placements.set(playerIndex, {
      position: slots[slotIndex].position,
      ...slots[slotIndex].slot,
    });
  });

  const usedSlots = new Set(playerToSlot);
  const remainingSlots = slots.filter((_, index) => !usedSlots.has(index));

  // Elenco com titulares a mais pra formação (bug de dados — ex: 2 titulares
  // na mesma posição numa formação com 1 slot só) estoura o template: quem
  // sobra cai na própria dica natural em vez de um slot. Sem esse contador,
  // dois jogadores com a mesma posição cairiam exatamente um em cima do
  // outro, e um deles ficaria impossível de selecionar/arrastar — por isso
  // cada repetição da mesma dica ganha um leve deslocamento.
  const overflowCount = new Map<string, number>();

  const filled = outfield.map((player, index) => {
    const placement = placements.get(index);
    if (placement) {
      return { player, position: placement.position, ...toPixels(placement) };
    }

    const hint = naturalSlot(player);
    const hintKey = `${hint.line},${hint.column}`;
    const repeat = overflowCount.get(hintKey) ?? 0;
    overflowCount.set(hintKey, repeat + 1);

    const offsetSlot: FormationSlot = {
      line: hint.line,
      column: Math.min(1, hint.column + repeat * 0.06),
    };

    return {
      player,
      position: player.position as PositionCode,
      ...toPixels(offsetSlot),
    };
  });

  const empty = remainingSlots.map(({ slot, position }) => ({
    player: null,
    position,
    ...toPixels(slot),
  }));

  return [...filled, ...empty];
};

export const buildPitchSlots = (
  starters: RosterPlayer[],
  formation: Formation | null,
): PitchSlot[] => {
  const goalkeeper =
    starters.find((player) => player.position === 'GOL') ?? null;
  const outfield = starters.filter((player) => player.position !== 'GOL');

  const goalkeeperSlot: PitchSlot = {
    player: goalkeeper,
    position: 'GOL',
    ...toPixels({ line: 0, column: 0.5 }),
  };

  const template = formation ? FORMATION_LAYOUTS[formation] : undefined;

  const outfieldSlots =
    formation && template && template.length > 0
      ? matchToFormationLayout(
          outfield,
          template,
          assignSlotPositions(formation, template),
        )
      : buildGenericSlots(outfield);

  return [goalkeeperSlot, ...outfieldSlots];
};
