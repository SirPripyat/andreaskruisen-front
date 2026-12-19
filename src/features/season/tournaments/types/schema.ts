import { z } from 'zod';
import type { TeamWithRatings } from '@/features/admin/teams';
import { isValidGroupStageSetup, isValidMaxTeams } from '../api';
import {
  type ConfederationQuotas,
  type GroupStageConfig,
  QUOTA_CONFEDERATIONS,
  type QuotaConfederation,
  TOURNAMENT_FORMATS,
  type TournamentFormat,
} from './tournament';

// Campos numéricos chegam como string (mesmo padrão de maxTeams abaixo,
// digitados em <Input type="text">) e são convertidos pra number só no
// payload — ver submitTournament em use-create-tournament-drawer.ts.
export const groupStageConfigSchema = z
  .object({
    groupSize: z
      .string()
      .min(1, 'Informe o tamanho do grupo')
      .regex(/^\d+$/, 'Informe um número inteiro'),
    qualifiersPerGroup: z
      .string()
      .min(1, 'Informe quantos avançam por grupo')
      .regex(/^\d+$/, 'Informe um número inteiro'),
    doubleRound: z.boolean(),
    keepOwnedTeamsInSameGroup: z.boolean(),
  })
  .refine(
    (config) => Number(config.qualifiersPerGroup) <= Number(config.groupSize),
    {
      message: 'Classificados não pode ser maior que o tamanho do grupo',
      path: ['qualifiersPerGroup'],
    },
  );

// Uma entrada por confederação (0 = sem vaga); as zeradas são omitidas do
// payload — ver toConfederationQuotasPayload.
export const confederationQuotasSchema = z.object(
  Object.fromEntries(
    QUOTA_CONFEDERATIONS.map((confederation) => [
      confederation,
      z.number().int().min(0),
    ]),
  ) as Record<QuotaConfederation, z.ZodNumber>,
);

export type ConfederationQuotasFormValues = z.infer<
  typeof confederationQuotasSchema
>;

export const EMPTY_CONFEDERATION_QUOTAS = Object.fromEntries(
  QUOTA_CONFEDERATIONS.map((confederation) => [confederation, 0]),
) as ConfederationQuotasFormValues;

// Proporção padrão das vagas por região (base: 10/8/2/4 em 24 times).
// Só o peso relativo importa — ver distributeConfederationQuotas.
export const CONFEDERATION_QUOTA_WEIGHTS: ConfederationQuotasFormValues = {
  UEFA: 10,
  CONMEBOL: 8,
  CONCACAF: 2,
  AFC: 4,
};

// Reparte maxTeams entre as regiões na proporção de
// CONFEDERATION_QUOTA_WEIGHTS pelo método do maior resto: cada região leva o
// piso da sua fatia e as vagas que sobram vão pras maiores frações (empate:
// maior peso). A soma sempre fecha em maxTeams.
export const distributeConfederationQuotas = (
  maxTeams: number,
): ConfederationQuotasFormValues => {
  if (maxTeams <= 0) return EMPTY_CONFEDERATION_QUOTAS;

  const totalWeight = sumConfederationQuotas(CONFEDERATION_QUOTA_WEIGHTS);
  const shares = QUOTA_CONFEDERATIONS.map((confederation) => {
    const weight = CONFEDERATION_QUOTA_WEIGHTS[confederation];
    const exact = (maxTeams * weight) / totalWeight;
    return {
      confederation,
      weight,
      quota: Math.floor(exact),
      remainder: exact - Math.floor(exact),
    };
  });

  const leftover =
    maxTeams - shares.reduce((total, share) => total + share.quota, 0);
  const byLargestRemainder = [...shares].sort(
    (a, b) => b.remainder - a.remainder || b.weight - a.weight,
  );
  for (const share of byLargestRemainder.slice(0, leftover)) share.quota += 1;

  return Object.fromEntries(
    shares.map(({ confederation, quota }) => [confederation, quota]),
  ) as ConfederationQuotasFormValues;
};

export const sumConfederationQuotas = (
  quotas: Partial<ConfederationQuotasFormValues> | undefined,
): number =>
  Object.values(quotas ?? {}).reduce<number>(
    (total, value) => total + (value ?? 0),
    0,
  );

export const toConfederationQuotasPayload = (
  quotas: ConfederationQuotasFormValues,
): ConfederationQuotas =>
  Object.fromEntries(
    Object.entries(quotas).filter(([, value]) => value > 0),
  ) as ConfederationQuotas;

export const createTournamentSchema = z
  .object({
    name: z.string().min(1, 'Informe o nome do torneio'),
    format: z.enum(TOURNAMENT_FORMATS),
    maxTeams: z
      .string()
      .min(1, 'Informe a quantidade máxima de times')
      .regex(/^\d+$/, 'Informe um número inteiro'),
    // Obrigatório só pra format = GROUP_STAGE_KNOCKOUT (ver refines abaixo).
    groupStageConfig: groupStageConfigSchema.optional(),
    // Cotas por confederação valem pra qualquer formato. Com cotas, a seleção
    // manual de times pode ficar abaixo de maxTeams — o backend sorteia o
    // resto dentro das cotas.
    useConfederationQuotas: z.boolean(),
    confederationQuotas: confederationQuotasSchema,
  })
  .refine(
    (data) =>
      data.format === 'GROUP_STAGE_KNOCKOUT' ||
      isValidMaxTeams(data.format, Number(data.maxTeams)),
    {
      message: 'Quantidade inválida para esse formato de torneio',
      path: ['maxTeams'],
    },
  )
  .refine(
    (data) =>
      !data.useConfederationQuotas ||
      sumConfederationQuotas(data.confederationQuotas) ===
        Number(data.maxTeams),
    {
      message: 'A soma das cotas precisa ser igual à quantidade de times',
      path: ['confederationQuotas'],
    },
  )
  .refine(
    (data) =>
      data.format !== 'GROUP_STAGE_KNOCKOUT' ||
      data.groupStageConfig !== undefined,
    {
      message: 'Configure a fase de grupos para esse formato',
      path: ['groupStageConfig'],
    },
  )
  .refine(
    (data) =>
      data.format === 'GROUP_STAGE_KNOCKOUT' ||
      data.groupStageConfig === undefined,
    {
      message: 'Configuração de grupos só se aplica a esse formato',
      path: ['groupStageConfig'],
    },
  )
  .refine(
    (data) =>
      data.format !== 'GROUP_STAGE_KNOCKOUT' ||
      (data.groupStageConfig !== undefined &&
        isValidGroupStageSetup(Number(data.maxTeams), {
          groupSize: Number(data.groupStageConfig.groupSize),
          qualifiersPerGroup: Number(data.groupStageConfig.qualifiersPerGroup),
        })),
    {
      message:
        'A quantidade de times precisa ser múltipla do tamanho do grupo e o total de classificados precisa ser pelo menos 2',
      path: ['maxTeams'],
    },
  );

export type CreateTournamentFormValues = z.infer<typeof createTournamentSchema>;

// Time escolhido no elenco do torneio, com o dono (ausente = CPU).
export type SelectedTeamEntry = {
  team: TeamWithRatings;
  ownerId?: string;
};

export type CreateTournamentPayload = {
  name: string;
  format: TournamentFormat;
  maxTeams: number;
  teamIds: string[];
  groupStageConfig?: GroupStageConfig;
  confederationQuotas?: ConfederationQuotas;
};

// POST /tournaments/draw-preview — ver drawTournamentTeams.
export type DrawTournamentTeamsPayload = {
  maxTeams: number;
  // Times já escolhidos (contam dentro da cota da confederação deles); o
  // sorteio completa só as vagas restantes.
  teamIds: string[];
  confederationQuotas?: ConfederationQuotas;
};

export type DrawTournamentTeamsResult = {
  // Só os sorteados (maxTeams - teamIds.length), no mesmo formato de
  // GET /clubs.
  teams: TeamWithRatings[];
};
