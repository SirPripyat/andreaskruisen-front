import { zodResolver } from '@hookform/resolvers/zod';
import { useMemo } from 'react';
import { useFieldArray, useForm, useWatch } from 'react-hook-form';
import { toast } from 'sonner';
import {
  useMatchDetail,
  useReplaceMatchGoals,
  useSimulateMatch,
} from '@/features/season/tournaments';
import {
  createFormSchema,
  type MatchGoalsFormValues,
  toFormValues,
} from '../utils';

type UseRegisterMatchGoalsFormParams = {
  tournamentId: string;
  matchId: string | null;
  onSaved: () => void;
};

// Estado e regras do registro de placar compartilhados entre o drawer do
// desktop e o sheet do mobile — cada plataforma só decide a apresentação.
export const useRegisterMatchGoalsForm = ({
  tournamentId,
  matchId,
  onSaved,
}: UseRegisterMatchGoalsFormParams) => {
  const {
    data: match,
    isPending,
    isError,
    refetch,
  } = useMatchDetail(tournamentId, matchId ?? undefined);
  const { mutate, isPending: isSaving } = useReplaceMatchGoals(
    tournamentId,
    matchId ?? undefined,
  );
  const { mutate: simulate, isPending: isSimulating } = useSimulateMatch(
    tournamentId,
    matchId ?? undefined,
  );

  const formSchema = useMemo(
    () => createFormSchema(match?.phaseType ?? 'GROUP'),
    [match?.phaseType],
  );

  const form = useForm<MatchGoalsFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { homeGoals: [], awayGoals: [] },
    values: match ? toFormValues(match) : undefined,
  });
  const { control, handleSubmit } = form;

  const homeArray = useFieldArray({ control, name: 'homeGoals' });
  const awayArray = useFieldArray({ control, name: 'awayGoals' });
  // `fields` do useFieldArray só reflete mudanças estruturais (add/remove),
  // não o valor digitado/selecionado em cada linha — por isso watch separado
  // pra saber o artilheiro já escolhido de cada gol.
  const homeGoalsWatch = useWatch({ control, name: 'homeGoals' }) ?? [];
  const awayGoalsWatch = useWatch({ control, name: 'awayGoals' }) ?? [];

  const readOnly = match?.locked ?? false;
  // Pênaltis só existem pra desempatar uma eliminatória — a API rejeita o
  // campo fora desse caso, então ele só aparece (e só é enviado) aqui.
  const isTiedKnockout =
    match?.phaseType === 'KNOCKOUT' &&
    homeArray.fields.length === awayArray.fields.length;

  const onSubmit = (values: MatchGoalsFormValues) => {
    const goals = [...values.homeGoals, ...values.awayGoals].map((goal) => ({
      scorerId: goal.scorerId,
      assistId: goal.assistId === '' ? undefined : goal.assistId,
    }));

    mutate(
      {
        goals,
        penalties:
          isTiedKnockout && values.penalties
            ? {
                homeScore: Number(values.penalties.homeScore),
                awayScore: Number(values.penalties.awayScore),
              }
            : undefined,
      },
      {
        onSuccess: () => {
          toast.success('Placar registrado com sucesso.');
          onSaved();
        },
      },
    );
  };

  const handleSimulate = () =>
    simulate(undefined, {
      onSuccess: () => {
        toast.success('Resultado simulado com sucesso.');
      },
    });

  return {
    match,
    isPending,
    isError,
    refetch,
    isSaving,
    isSimulating,
    form,
    homeArray,
    awayArray,
    homeGoalsWatch,
    awayGoalsWatch,
    readOnly,
    isTiedKnockout,
    submit: handleSubmit(onSubmit),
    simulate: handleSimulate,
  };
};
