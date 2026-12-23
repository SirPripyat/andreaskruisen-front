import { zodResolver } from '@hookform/resolvers/zod';
import type { FormEvent } from 'react';
import { useEffect, useRef, useState } from 'react';
import { type Path, useForm, useWatch } from 'react-hook-form';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';
import type { TeamWithRatings } from '@/features/admin/teams';
import { listClubs } from '@/features/season/clubs';
import {
  CHAMPIONS_MAX_TEAMS,
  type CreateTournamentFormValues,
  createTournamentSchema,
  distributeConfederationQuotas,
  EMPTY_CONFEDERATION_QUOTAS,
  type RosterAutoOrigin,
  sumConfederationQuotas,
  type TournamentFormat,
  toConfederationQuotasPayload,
  useCreateTournament,
  useDrawTournamentTeams,
} from '@/features/season/tournaments';
import { useStepNavigation } from '@/hooks';
import { getErrorMessage, pluralize } from '@/lib';
import { useTournamentRoster } from './use-tournament-roster';

export const CREATE_TOURNAMENT_STEPS = [
  { id: 'info', label: 'Informações' },
  { id: 'format', label: 'Formato & vagas' },
  { id: 'roster', label: 'Elenco' },
] as const;

// Drawer do desktop: o formato sai junto com o nome na primeira etapa e a
// segunda fica só com as regras daquele formato (vagas, grupos, cotas).
export const CREATE_TOURNAMENT_DRAWER_STEPS = [
  { id: 'setup', label: 'Nome & formato' },
  { id: 'rules', label: 'Regras & vagas' },
  { id: 'roster', label: 'Elenco' },
] as const;

export type CreateTournamentLayout = 'wizard' | 'drawer';

export type CreateTournamentStepId =
  | (typeof CREATE_TOURNAMENT_STEPS)[number]['id']
  | (typeof CREATE_TOURNAMENT_DRAWER_STEPS)[number]['id'];

type CreateTournamentStep = { id: CreateTournamentStepId; label: string };

const LAYOUT_STEPS: Record<
  CreateTournamentLayout,
  readonly CreateTournamentStep[]
> = {
  wizard: CREATE_TOURNAMENT_STEPS,
  drawer: CREATE_TOURNAMENT_DRAWER_STEPS,
};

// No CHAMPIONS a etapa de elenco também mostra os potes da fase de liga.
const withChampionsRosterLabel = (steps: readonly CreateTournamentStep[]) =>
  steps.map((step) =>
    step.id === 'roster' ? { ...step, label: 'Elenco & potes' } : step,
  );

const RULES_FIELDS: Path<CreateTournamentFormValues>[] = [
  'maxTeams',
  'groupStageConfig',
  'confederationQuotas',
];

const STEP_FIELDS: Record<
  CreateTournamentStepId,
  Path<CreateTournamentFormValues>[]
> = {
  info: ['name'],
  format: ['format', ...RULES_FIELDS],
  setup: ['name', 'format'],
  rules: RULES_FIELDS,
  roster: [],
};

const GROUP_STAGE_CONFIG_DEFAULTS = {
  groupSize: '4',
  qualifiersPerGroup: '2',
  doubleRound: false,
  keepOwnedTeamsInSameGroup: true,
};

const getSubmitLabel = (isLastStep: boolean, isSubmitting: boolean) => {
  if (!isLastStep) return 'Avançar';
  if (isSubmitting) return 'Criando...';
  return 'Criar torneio';
};

const CREATE_TOURNAMENT_DEFAULTS: CreateTournamentFormValues = {
  name: '',
  format: 'LEAGUE',
  maxTeams: '',
  useConfederationQuotas: false,
  confederationQuotas: EMPTY_CONFEDERATION_QUOTAS,
};

type FootStatus = { tone: 'ok' | 'warn'; text: string };

const getFootStatus = ({
  hasName,
  maxTeamsNumber,
  teamsCountMismatch,
  selectedTeamsCount,
  useQuotas,
  quotasComplete,
  isChampions,
}: {
  isChampions: boolean;
  hasName: boolean;
  maxTeamsNumber: number | undefined;
  teamsCountMismatch: boolean;
  selectedTeamsCount: number;
  useQuotas: boolean;
  quotasComplete: boolean;
}): FootStatus => {
  if (!hasName) {
    return { tone: 'warn', text: 'Dê um nome ao torneio para continuar.' };
  }
  if (maxTeamsNumber === undefined) {
    return { tone: 'warn', text: 'Escolha a quantidade de times.' };
  }
  if (useQuotas && !quotasComplete) {
    return {
      tone: 'warn',
      text: `Distribua as ${maxTeamsNumber} vagas entre as confederações.`,
    };
  }
  // CHAMPIONS mostra os potes antes de criar, então as vagas que faltam
  // precisam ser sorteadas na etapa de elenco (não no create).
  const missing = maxTeamsNumber - selectedTeamsCount;
  if (isChampions && missing > 0) {
    return {
      tone: 'warn',
      text: `Sorteie ou complete ${pluralize(missing, 'a vaga que falta', `as ${missing} vagas que faltam`)} para ver os potes.`,
    };
  }
  if (useQuotas) {
    const excess = selectedTeamsCount - maxTeamsNumber;
    if (excess > 0) {
      return {
        tone: 'warn',
        text: `Remova ${excess} ${pluralize(excess, 'time', 'times')} para encaixar no formato.`,
      };
    }
    const drawn = maxTeamsNumber - selectedTeamsCount;
    return {
      tone: 'ok',
      text:
        drawn > 0
          ? `${drawn} ${pluralize(drawn, 'time será sorteado', 'times serão sorteados')} dentro das cotas.`
          : 'Elenco completo — pronto para criar o torneio.',
    };
  }
  if (teamsCountMismatch) {
    const diff = maxTeamsNumber - selectedTeamsCount;
    return {
      tone: 'warn',
      text:
        diff > 0
          ? `Faltam ${diff} ${pluralize(diff, 'time', 'times')} para completar o elenco.`
          : `Remova ${-diff} ${pluralize(-diff, 'time', 'times')} para encaixar no formato.`,
    };
  }
  return { tone: 'ok', text: 'Elenco completo — pronto para criar o torneio.' };
};

type UseCreateTournamentFormParams = {
  // Avisado quando o wizard abre/fecha (ex.: fechar o sheet mobile após criar).
  onOpenChange?: (open: boolean) => void;
  // Divisão das etapas: o wizard mobile ou o drawer do desktop.
  layout?: CreateTournamentLayout;
};

export const useCreateTournamentForm = ({
  onOpenChange: onExternalOpenChange,
  layout = 'wizard',
}: UseCreateTournamentFormParams = {}) => {
  const navigate = useNavigate();
  const [open, setInternalOpen] = useState(false);

  const setOpen = (nextOpen: boolean) => {
    setInternalOpen(nextOpen);
    onExternalOpenChange?.(nextOpen);
  };
  const { mutateAsync, isPending: isCreating } = useCreateTournament();
  const { mutate: drawTeamsPreview, isPending: isDrawing } =
    useDrawTournamentTeams();
  // Times que vieram do último sorteio ou "N melhores" — os dois trocam só
  // esses, mantendo os escolhidos à mão (e os que o usuário trocou depois).
  const [autoTeamOrigins, setAutoTeamOrigins] = useState<
    Map<string, RosterAutoOrigin>
  >(() => new Map());
  const [isFillingBest, setIsFillingBest] = useState(false);
  const {
    register,
    control,
    handleSubmit,
    reset,
    setValue,
    trigger,
    formState: { errors },
  } = useForm<CreateTournamentFormValues>({
    resolver: zodResolver(createTournamentSchema),
    defaultValues: CREATE_TOURNAMENT_DEFAULTS,
  });
  const name = useWatch({ control, name: 'name' });
  const format = useWatch({ control, name: 'format' });
  const maxTeamsValue = useWatch({ control, name: 'maxTeams' });
  const groupStageConfig = useWatch({ control, name: 'groupStageConfig' });
  const useQuotas = useWatch({ control, name: 'useConfederationQuotas' });
  const confederationQuotas = useWatch({
    control,
    name: 'confederationQuotas',
  });

  // Sempre que a quantidade de times muda (formato, chips de vagas ou config
  // de grupos), as cotas voltam pra proporção padrão daquele total. O ref
  // evita sobrescrever ajustes manuais quando nada mudou.
  const previousMaxTeamsRef = useRef(maxTeamsValue);
  useEffect(() => {
    if (previousMaxTeamsRef.current === maxTeamsValue) return;
    previousMaxTeamsRef.current = maxTeamsValue;
    setValue(
      'confederationQuotas',
      distributeConfederationQuotas(Number(maxTeamsValue) || 0),
    );
  }, [maxTeamsValue, setValue]);

  const {
    currentStep,
    furthestStepIndex,
    goToStep,
    goBack,
    goNext,
    resetSteps,
    isFirstStep,
    isLastStep,
  } = useStepNavigation(LAYOUT_STEPS[layout], (step) =>
    trigger(STEP_FIELDS[step]),
  );

  // Trocar o formato zera as vagas (CHAMPIONS trava em 24) e liga/desliga a
  // config de grupos.
  const changeFormat = (value: TournamentFormat) => {
    if (value === format) return;
    setValue('format', value);
    setValue(
      'maxTeams',
      value === 'CHAMPIONS' ? String(CHAMPIONS_MAX_TEAMS) : '',
    );
    setValue(
      'groupStageConfig',
      value === 'GROUP_STAGE_KNOCKOUT'
        ? GROUP_STAGE_CONFIG_DEFAULTS
        : undefined,
    );
  };

  const {
    selectedTeams,
    selectTeam,
    removeTeam,
    linkOwners,
    isLinkingTeams,
    resetRoster,
    seedFromSquads,
  } = useTournamentRoster();

  const maxTeamsNumber = maxTeamsValue ? Number(maxTeamsValue) : undefined;
  // Com cotas por confederação, a seleção manual pode ficar abaixo de
  // maxTeams (inclusive vazia) — o backend sorteia o resto dentro das cotas.
  // Sem cotas, precisa bater exatamente.
  // No CHAMPIONS o elenco precisa fechar antes de criar (os potes aparecem
  // na etapa de elenco), mesmo com cotas.
  const teamsCountMismatch =
    maxTeamsNumber !== undefined &&
    (useQuotas && format !== 'CHAMPIONS'
      ? selectedTeams.size > maxTeamsNumber
      : selectedTeams.size !== maxTeamsNumber);
  const quotasComplete =
    !useQuotas ||
    (maxTeamsNumber !== undefined &&
      sumConfederationQuotas(confederationQuotas) === maxTeamsNumber);

  // Sortear e "N melhores" agem só nas vagas que não foram escolhidas à mão:
  // os escolhidos ficam fixos e os automáticos anteriores são substituídos.
  const autoSelectedIds = Array.from(autoTeamOrigins.keys()).filter((teamId) =>
    selectedTeams.has(teamId),
  );
  const keptTeamIds = Array.from(selectedTeams.keys()).filter(
    (teamId) => !autoTeamOrigins.has(teamId),
  );
  const slotsToFill =
    maxTeamsNumber !== undefined
      ? Math.max(0, maxTeamsNumber - keptTeamIds.length)
      : 0;
  const hasAutoTeams = autoSelectedIds.length > 0;
  const isRedraw = autoSelectedIds.some(
    (teamId) => autoTeamOrigins.get(teamId) === 'draw',
  );
  const isBestApplied =
    hasAutoTeams && !isRedraw && selectedTeams.size === maxTeamsNumber;

  // O sorteio roda no back (respeitando as cotas) e cai na seleção pro
  // usuário revisar e trocar na mão antes de criar.
  const canDrawTeams = slotsToFill > 0 && quotasComplete;
  // GET /clubs não traz a confederação do clube, então "melhores" não
  // consegue respeitar as cotas — com cotas, só o sorteio completa.
  const canFillBest = !useQuotas && slotsToFill > 0 && !isBestApplied;

  const forgetAutoOrigin = (teamId: string) =>
    setAutoTeamOrigins((current) => {
      if (!current.has(teamId)) return current;
      const next = new Map(current);
      next.delete(teamId);
      return next;
    });

  const selectManualTeam = (team: TeamWithRatings) => {
    selectTeam(team);
    forgetAutoOrigin(team.id);
  };

  const removeRosterTeam = (teamId: string) => {
    // Time com dono (participante) não sai do elenco.
    if (selectedTeams.get(teamId)?.ownerId) return;
    removeTeam(teamId);
    forgetAutoOrigin(teamId);
  };

  // Elenco cheio: o time escolhido à mão entra no lugar de um automático.
  const swapTeam = (outTeamId: string, team: TeamWithRatings) => {
    removeRosterTeam(outTeamId);
    selectManualTeam(team);
  };

  const replaceAutoTeams = (
    teams: TeamWithRatings[],
    origin: RosterAutoOrigin,
  ) => {
    for (const teamId of autoSelectedIds) removeTeam(teamId);
    for (const team of teams) selectTeam(team);
    setAutoTeamOrigins(new Map(teams.map((team) => [team.id, origin])));
  };

  const clearAutoTeams = () => {
    for (const teamId of autoSelectedIds) removeTeam(teamId);
    setAutoTeamOrigins(new Map());
  };

  const drawTeams = () => {
    if (!canDrawTeams || maxTeamsNumber === undefined) return;

    drawTeamsPreview(
      {
        maxTeams: maxTeamsNumber,
        teamIds: keptTeamIds,
        confederationQuotas: useQuotas
          ? toConfederationQuotasPayload(confederationQuotas)
          : undefined,
      },
      { onSuccess: ({ teams }) => replaceAutoTeams(teams, 'draw') },
    );
  };

  const fillBestTeams = () => {
    if (!canFillBest || maxTeamsNumber === undefined) return;

    const keptIds = new Set(keptTeamIds);
    setIsFillingBest(true);

    // As maxTeams primeiras por overall sempre sobram slotsToFill fora dos
    // escolhidos (no máximo keptIds.size delas já estão no elenco).
    return listClubs({
      page: 1,
      pageSize: maxTeamsNumber,
      sortBy: 'averageOverallRating',
      sortOrder: 'desc',
    })
      .then((result) =>
        replaceAutoTeams(
          result.data
            .filter((team) => !keptIds.has(team.id))
            .slice(0, slotsToFill),
          'best',
        ),
      )
      .catch((err) =>
        toast.error(
          getErrorMessage(err, 'Não foi possível completar os times.'),
        ),
      )
      .finally(() => setIsFillingBest(false));
  };

  const resetDraw = () => setAutoTeamOrigins(new Map());

  const hasName = name.trim().length > 0;
  const rosterComplete = maxTeamsNumber !== undefined && !teamsCountMismatch;

  const groupStageConfigFilled =
    format !== 'GROUP_STAGE_KNOCKOUT' ||
    (!!groupStageConfig?.groupSize && !!groupStageConfig?.qualifiersPerGroup);

  const rulesComplete =
    maxTeamsNumber !== undefined && groupStageConfigFilled && quotasComplete;

  const stepCompletion: Record<CreateTournamentStepId, boolean> = {
    info: hasName,
    format: rulesComplete,
    setup: hasName,
    rules: rulesComplete,
    roster: rosterComplete,
  };

  const submitTournament = (values: CreateTournamentFormValues) => {
    if (teamsCountMismatch && values.useConfederationQuotas) {
      toast.error(
        `Selecione no máximo ${maxTeamsNumber} ${pluralize(maxTeamsNumber ?? 0, 'time', 'times')} (atualmente ${selectedTeams.size}).`,
      );
      return;
    }

    if (teamsCountMismatch) {
      toast.error(
        `Selecione exatamente ${maxTeamsNumber} ${pluralize(maxTeamsNumber ?? 0, 'time', 'times')} (atualmente ${selectedTeams.size}).`,
      );
      return;
    }

    const entries = Array.from(selectedTeams.values());

    return mutateAsync({
      name: values.name,
      format: values.format,
      maxTeams: Number(values.maxTeams),
      teamIds: entries.map(({ team }) => team.id),
      groupStageConfig: values.groupStageConfig
        ? {
            groupSize: Number(values.groupStageConfig.groupSize),
            qualifiersPerGroup: Number(
              values.groupStageConfig.qualifiersPerGroup,
            ),
            doubleRound: values.groupStageConfig.doubleRound,
            keepOwnedTeamsInSameGroup:
              values.groupStageConfig.keepOwnedTeamsInSameGroup,
          }
        : undefined,
      confederationQuotas: values.useConfederationQuotas
        ? toConfederationQuotasPayload(values.confederationQuotas)
        : undefined,
    })
      .then((created) =>
        linkOwners(created.seasonId, entries).then(() => created),
      )
      .then((created) => {
        toast.success(`Torneio "${created.name}" criado com sucesso.`);
        reset();
        resetRoster();
        resetDraw();
        resetSteps();
        setOpen(false);
        navigate(`/tournaments/${created.id}`);
      });
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    if (isLastStep) return handleSubmit(submitTournament)(event);

    event.preventDefault();
    goNext();
  };

  const onOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (!nextOpen) {
      reset();
      resetRoster();
      resetDraw();
      resetSteps();
    }
  };

  const isSubmitting = isCreating || isLinkingTeams;
  const submitLabel = getSubmitLabel(isLastStep, isSubmitting);
  const isSubmitDisabled =
    isLastStep &&
    (isSubmitting ||
      maxTeamsNumber === undefined ||
      teamsCountMismatch ||
      !quotasComplete);

  const footStatus = getFootStatus({
    hasName,
    maxTeamsNumber,
    teamsCountMismatch,
    selectedTeamsCount: selectedTeams.size,
    useQuotas,
    quotasComplete,
    isChampions: format === 'CHAMPIONS',
  });

  const isChampions = format === 'CHAMPIONS';
  const steps = isChampions
    ? withChampionsRosterLabel(LAYOUT_STEPS[layout])
    : LAYOUT_STEPS[layout];

  return {
    open,
    onOpenChange,
    steps,
    isChampions,
    name,
    format,
    changeFormat,
    groupStageConfig,
    confederationQuotas,
    register,
    control,
    setValue,
    errors,
    onSubmit,
    selectedTeams,
    selectTeam: selectManualTeam,
    removeTeam: removeRosterTeam,
    swapTeam,
    seedFromSquads,
    maxTeamsValue,
    maxTeamsNumber,
    teamsCountMismatch,
    useQuotas,
    autoTeamOrigins,
    slotsToFill,
    hasAutoTeams,
    clearAutoTeams,
    drawTeams,
    canDrawTeams,
    isDrawing,
    isRedraw,
    fillBestTeams,
    canFillBest,
    isFillingBest,
    currentStep,
    goToStep,
    goBack,
    isFirstStep,
    isLastStep,
    furthestStepIndex,
    stepCompletion,
    footStatus,
    submitLabel,
    isSubmitting,
    isSubmitDisabled,
  };
};
