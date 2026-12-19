import { z } from 'zod';
import type { MatchDetail, PhaseType } from '@/features/season/tournaments';

export const GoalRowSchema = z.object({
  scorerId: z.string().min(1, 'Selecione o artilheiro'),
  assistId: z.string(),
});

export const PenaltiesSchema = z
  .object({
    homeScore: z
      .string()
      .min(1, 'Informe o placar')
      .regex(/^\d+$/, 'Informe um número válido'),
    awayScore: z
      .string()
      .min(1, 'Informe o placar')
      .regex(/^\d+$/, 'Informe um número válido'),
  })
  .refine((penalties) => penalties.homeScore !== penalties.awayScore, {
    message: 'Pênaltis não podem terminar empatados',
    path: ['awayScore'],
  });

// O shape fica fora do PenaltiesSchema de validação: o campo de pênaltis
// continua registrado pelo react-hook-form (shouldUnregister é false por
// padrão) mesmo depois que o usuário desfaz o empate removendo gols, então
// validar esse shape incondicionalmente faria o submit falhar em silêncio
// (o PenaltiesField já nem está mais montado pra mostrar o erro). A validação
// de fato só roda dentro do superRefine, e só quando o empate persiste.
const PenaltiesShape = z.object({
  homeScore: z.string(),
  awayScore: z.string(),
});

const BaseFormSchema = z.object({
  homeGoals: z.array(GoalRowSchema),
  awayGoals: z.array(GoalRowSchema),
  penalties: PenaltiesShape.optional(),
});

export type MatchGoalsFormValues = z.infer<typeof BaseFormSchema>;
export type MatchGoalRow = MatchGoalsFormValues['homeGoals'][number];
export type MatchGoalsFieldName = 'homeGoals' | 'awayGoals';

// Pênaltis só existem (e só são aceitos pela API) quando a partida é
// eliminatória e termina empatada — por isso a exigência do campo depende da
// fase, e o schema precisa ser construído por partida em vez de ser estático.
export const createFormSchema = (phaseType: PhaseType) => {
  return BaseFormSchema.superRefine((values, ctx) => {
    const isTiedKnockout =
      phaseType === 'KNOCKOUT' &&
      values.homeGoals.length === values.awayGoals.length;

    if (!isTiedKnockout) return;

    if (!values.penalties) {
      ctx.addIssue({
        code: 'custom',
        path: ['penalties'],
        message: 'Empate na eliminatória: informe o resultado dos pênaltis',
      });
      return;
    }

    const result = PenaltiesSchema.safeParse(values.penalties);
    if (!result.success) {
      for (const issue of result.error.issues) {
        ctx.addIssue({ ...issue, path: ['penalties', ...issue.path] });
      }
    }
  });
};

export const toFormValues = (
  match: MatchDetail | undefined,
): MatchGoalsFormValues => {
  if (!match) {
    return { homeGoals: [], awayGoals: [], penalties: undefined };
  }

  const homePlayerIds = new Set(match.homeTeam.players.map((p) => p.id));
  const homeGoals: MatchGoalsFormValues['homeGoals'] = [];
  const awayGoals: MatchGoalsFormValues['awayGoals'] = [];

  for (const goal of match.goals) {
    const row = { scorerId: goal.scorer.id, assistId: goal.assist?.id ?? '' };
    if (homePlayerIds.has(goal.scorer.id)) {
      homeGoals.push(row);
    } else {
      awayGoals.push(row);
    }
  }

  return {
    homeGoals,
    awayGoals,
    penalties: match.penalties
      ? {
          homeScore: String(match.penalties.homeScore),
          awayScore: String(match.penalties.awayScore),
        }
      : undefined,
  };
};
