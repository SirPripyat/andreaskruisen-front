import {
  CHAMPIONS_DIRECT_QUALIFIERS,
  CHAMPIONS_MAX_TEAMS,
  CHAMPIONS_POTS_COUNT,
  type CreateTournamentFormValues,
  nextPowerOfTwo,
  TOURNAMENT_FORMAT_LABELS,
  type TournamentFormat,
} from '@/features/season/tournaments';
import { pluralize } from '@/lib';
import type { CreateTournamentStepId } from '@/shared/features/tournaments';

export type SheetRow = { label: string; value: string; muted?: boolean };

type FormatDetails = {
  description: string;
  foot: string;
  isNew: boolean;
  // Ficha da etapa 1, antes de escolher as regras.
  rows: SheetRow[];
};

export const DRAWER_FORMAT_DETAILS: Record<TournamentFormat, FormatDetails> = {
  LEAGUE: {
    description:
      'Todos jogam entre si num turno único. O líder da tabela vence.',
    foot: '4–24 times',
    isNew: false,
    rows: [
      { label: 'Times', value: '4 a 24, de 4 em 4', muted: true },
      { label: 'Campeão', value: 'líder da tabela' },
      { label: 'Etapa 2', value: 'vagas e cotas', muted: true },
      { label: 'Etapa 3', value: 'elenco e donos', muted: true },
    ],
  },
  KNOCKOUT: {
    description: 'Eliminação direta a cada rodada, sem segunda chance.',
    foot: '2–64 times',
    isNew: false,
    rows: [
      { label: 'Times', value: 'potência de 2, até 64', muted: true },
      { label: 'Campeão', value: 'vencedor da final' },
      { label: 'Etapa 2', value: 'tamanho da chave e cotas', muted: true },
      { label: 'Etapa 3', value: 'elenco e donos', muted: true },
    ],
  },
  GROUP_STAGE_KNOCKOUT: {
    description: 'Classificação em grupos seguida de eliminatórias.',
    foot: 'Configurável',
    isNew: false,
    rows: [
      { label: 'Times', value: 'grupos × times por grupo', muted: true },
      { label: 'Campeão', value: 'vencedor do mata-mata' },
      { label: 'Etapa 2', value: 'grupos, classificados e cotas', muted: true },
      { label: 'Etapa 3', value: 'elenco e donos', muted: true },
    ],
  },
  CHAMPIONS: {
    description: 'Fase de liga com 4 potes, playoff e mata-mata em jogo único.',
    foot: `${CHAMPIONS_MAX_TEAMS} times · fixo`,
    isNew: true,
    rows: [
      { label: 'Times', value: `${CHAMPIONS_MAX_TEAMS}, fixo` },
      {
        label: 'Fase de liga',
        value: `${CHAMPIONS_POTS_COUNT} potes de ${CHAMPIONS_MAX_TEAMS / CHAMPIONS_POTS_COUNT}`,
      },
      { label: 'Etapa 2', value: 'só cotas por região', muted: true },
      { label: 'Etapa 3', value: 'elenco e potes', muted: true },
    ],
  },
};

// Espelha knockoutRoundName do back pras fases nomeadas; acima de oitavas
// usa o nome por extenso da fase.
// `at`/`to` são as contrações ("nas oitavas", "às quartas") pro rodapé.
const KNOCKOUT_ROUNDS: Record<
  number,
  { name: string; at: string; to: string }
> = {
  2: { name: 'Final', at: 'na', to: 'à' },
  4: { name: 'Semifinal', at: 'na', to: 'à' },
  8: { name: 'Quartas de final', at: 'nas', to: 'às' },
  16: { name: 'Oitavas de final', at: 'nas', to: 'às' },
  32: { name: '16-avos de final', at: 'nos', to: 'aos' },
  64: { name: '32-avos de final', at: 'nos', to: 'aos' },
};

export const getKnockoutRoundName = (bracketSize: number) =>
  KNOCKOUT_ROUNDS[bracketSize]?.name ?? `Chave de ${bracketSize}`;

const roundWith = (bracketSize: number, preposition: 'at' | 'to') => {
  const round = KNOCKOUT_ROUNDS[bracketSize];
  if (!round) return `a chave de ${bracketSize}`;
  return `${round[preposition]} ${round.name.toLowerCase()}`;
};

// Rodadas da chave, da primeira até a final (ex.: 16 → [16, 8, 4, 2]).
export const getKnockoutRounds = (bracketSize: number): number[] => {
  const rounds: number[] = [];
  for (let size = bracketSize; size >= 2; size /= 2) rounds.push(size);
  return rounds;
};

export const CHAMPIONS_PLAYOFF_LAST = 12;

type RulesSummaryParams = {
  format: TournamentFormat;
  maxTeams: number | undefined;
  groupStageConfig: CreateTournamentFormValues['groupStageConfig'];
};

type RulesSummary = {
  // Linha embaixo do nome do torneio na ficha.
  subtitle: string;
  rows: SheetRow[];
  // Resumo do rodapé quando a etapa de regras está completa.
  footText: string;
};

const leagueSummary = (teams: number): RulesSummary => {
  const rounds = teams - 1;
  const matches = (teams * rounds) / 2;
  return {
    subtitle: `Pontos corridos · ${teams} times`,
    rows: [
      { label: 'Rodadas', value: String(rounds) },
      { label: 'Jogos', value: String(matches) },
      { label: 'Campeão', value: 'líder da tabela' },
    ],
    footText: `${teams} times em turno único, ${matches} jogos.`,
  };
};

const knockoutSummary = (teams: number): RulesSummary => {
  const phases = getKnockoutRounds(teams).length;
  const roundName = getKnockoutRoundName(teams);
  return {
    subtitle: `Mata-mata · ${teams} times`,
    rows: [
      { label: 'Começa em', value: roundName },
      { label: 'Fases', value: String(phases) },
      { label: 'Jogos', value: String(teams - 1) },
    ],
    footText: `Chave de ${teams}, começando ${roundWith(teams, 'at')}.`,
  };
};

const groupStageSummary = (
  teams: number,
  config: NonNullable<CreateTournamentFormValues['groupStageConfig']>,
): RulesSummary => {
  const groupSize = Number(config.groupSize) || 0;
  const qualifiers = Number(config.qualifiersPerGroup) || 0;
  const groups = groupSize > 0 ? teams / groupSize : 0;
  const classified = groups * qualifiers;
  const bracket = nextPowerOfTwo(classified);
  const groupMatches =
    ((groups * groupSize * (groupSize - 1)) / 2) * (config.doubleRound ? 2 : 1);
  const knockoutName = getKnockoutRoundName(bracket);

  return {
    subtitle: `Fase de grupos · ${teams} times`,
    rows: [
      { label: 'Grupos', value: `${groups} × ${groupSize} times` },
      { label: 'Jogos na fase de grupos', value: String(groupMatches) },
      {
        label: 'Classificados',
        value: `${classified} · ${qualifiers} por grupo`,
      },
      {
        label: 'Mata-mata',
        value:
          bracket > classified
            ? `${knockoutName} · ${bracket - classified} ${pluralize(bracket - classified, 'bye', 'byes')}`
            : knockoutName,
      },
    ],
    footText: `${teams} times em ${groups} ${pluralize(groups, 'grupo', 'grupos')}, ${classified} vão ${roundWith(bracket, 'to')}.`,
  };
};

const championsSummary = (): RulesSummary => ({
  subtitle: `Champions · ${CHAMPIONS_MAX_TEAMS} times`,
  rows: [
    {
      label: 'Potes',
      value: `${CHAMPIONS_POTS_COUNT} × ${CHAMPIONS_MAX_TEAMS / CHAMPIONS_POTS_COUNT} times`,
    },
    {
      label: 'Direto às quartas',
      value: `1º ao ${CHAMPIONS_DIRECT_QUALIFIERS}º`,
    },
    {
      label: 'Playoff',
      value: `${CHAMPIONS_DIRECT_QUALIFIERS + 1}º ao ${CHAMPIONS_PLAYOFF_LAST}º`,
    },
    { label: 'Mata-mata', value: 'jogo único' },
  ],
  footText: `${CHAMPIONS_MAX_TEAMS} times na fase de liga, mata-mata em jogo único.`,
});

// Ficha do torneio a partir das regras escolhidas. Sem quantidade de times
// ainda, cai na ficha genérica do formato.
export const getRulesSummary = ({
  format,
  maxTeams,
  groupStageConfig,
}: RulesSummaryParams): RulesSummary => {
  if (format === 'CHAMPIONS') return championsSummary();
  if (maxTeams === undefined || maxTeams <= 0)
    return {
      subtitle: `${TOURNAMENT_FORMAT_LABELS[format]} · ${DRAWER_FORMAT_DETAILS[format].foot}`,
      rows: DRAWER_FORMAT_DETAILS[format].rows,
      footText: '',
    };
  if (format === 'LEAGUE') return leagueSummary(maxTeams);
  if (format === 'KNOCKOUT') return knockoutSummary(maxTeams);
  if (groupStageConfig) return groupStageSummary(maxTeams, groupStageConfig);
  return knockoutSummary(maxTeams);
};

// Linha curta da ficha na etapa de elenco (ex.: "Grupos 4×4 · quartas").
export const getRosterSubtitle = ({
  format,
  maxTeams,
  groupStageConfig,
}: RulesSummaryParams) => {
  if (format === 'CHAMPIONS')
    return `Champions · ${CHAMPIONS_POTS_COUNT} potes`;
  if (!maxTeams) return TOURNAMENT_FORMAT_LABELS[format];
  if (format === 'LEAGUE')
    return `Pontos corridos · ${(maxTeams * (maxTeams - 1)) / 2} jogos`;
  if (format === 'KNOCKOUT')
    return `Mata-mata · ${getKnockoutRoundName(maxTeams).toLowerCase()}`;

  const groupSize = Number(groupStageConfig?.groupSize) || 0;
  const qualifiers = Number(groupStageConfig?.qualifiersPerGroup) || 0;
  const groups = groupSize > 0 ? maxTeams / groupSize : 0;
  const bracket = nextPowerOfTwo(groups * qualifiers);
  return `Grupos ${groups}×${groupSize} · ${getKnockoutRoundName(bracket).toLowerCase()}`;
};

type FootStatus = { tone: 'ok' | 'warn'; text: string };

type DrawerFootStatusParams = Omit<RulesSummaryParams, 'maxTeams'> & {
  currentStep: CreateTournamentStepId;
  stepCompletion: Record<CreateTournamentStepId, boolean>;
  // Status do elenco/validação calculado pelo useCreateTournamentForm.
  footStatus: FootStatus;
  maxTeamsNumber: number | undefined;
};

// Rodapé do drawer: as etapas 1 e 2 resumem o que já foi definido; fora
// isso (e na etapa de elenco) vale o status do formulário.
export const getDrawerFootStatus = ({
  currentStep,
  stepCompletion,
  footStatus,
  format,
  maxTeamsNumber,
  groupStageConfig,
}: DrawerFootStatusParams): FootStatus => {
  if (currentStep === 'setup' && stepCompletion.setup)
    return { tone: 'ok', text: 'Nome e formato definidos.' };
  if (currentStep === 'rules' && stepCompletion.rules)
    return {
      tone: 'ok',
      text: getRulesSummary({
        format,
        maxTeams: maxTeamsNumber,
        groupStageConfig,
      }).footText,
    };
  return footStatus;
};

type DrawLabelParams = {
  isDrawing: boolean;
  isRedraw: boolean;
  slotsToFill: number;
};

export const getDrawLabel = ({
  isDrawing,
  isRedraw,
  slotsToFill,
}: DrawLabelParams) => {
  if (isDrawing) return 'Sorteando...';
  if (isRedraw) return 'Sortear de novo';
  return `Sortear ${slotsToFill} ${pluralize(slotsToFill, 'faltante', 'faltantes')}`;
};

// Pote estimado de um clube que ainda não está no elenco do CHAMPIONS: a
// posição do overall dele entre os já escolhidos.
export const getEstimatedPot = (
  overall: number | null,
  selectedOveralls: (number | null)[],
) => {
  const potSize = CHAMPIONS_MAX_TEAMS / CHAMPIONS_POTS_COUNT;
  const above = selectedOveralls.filter(
    (value) => (value ?? 0) > (overall ?? 0),
  ).length;
  return Math.min(CHAMPIONS_POTS_COUNT, Math.floor(above / potSize) + 1);
};

// Nota embaixo da ficha na etapa de regras.
export const getRulesNote = (format: TournamentFormat, useQuotas: boolean) => {
  if (format === 'CHAMPIONS')
    return 'Os potes são montados pelo overall na próxima etapa.';
  if (useQuotas)
    return 'Com cotas ligadas, os times que você não escolher no elenco são sorteados dentro de cada região.';
  return 'Sem cotas, o torneio só é criado com o elenco completo.';
};

// Complemento de "N vagas abertas." no resumo do elenco.
export const getOpenSlotsHint = (isChampions: boolean, useQuotas: boolean) => {
  if (isChampions) return ' Sorteie pra ver os potes completos.';
  if (useQuotas)
    return ' Escolha à mão, sorteie agora ou deixe pro sorteio ao criar.';
  return ' Escolha à mão, sorteie ou complete pelos melhores.';
};
