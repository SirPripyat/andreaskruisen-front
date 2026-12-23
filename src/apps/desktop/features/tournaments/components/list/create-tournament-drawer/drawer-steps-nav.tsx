import { TOURNAMENT_FORMAT_LABELS } from '@/features/season/tournaments';
import type {
  CreateTournamentStepId,
  useCreateTournamentForm,
} from '@/shared/features/tournaments';
import { DrawerStepButton } from './drawer-step-button';

type DrawerStepsNavProps = {
  wizard: ReturnType<typeof useCreateTournamentForm>;
};

export const DrawerStepsNav = ({ wizard }: DrawerStepsNavProps) => {
  const {
    steps,
    currentStep,
    goToStep,
    furthestStepIndex,
    stepCompletion,
    format,
    maxTeamsNumber,
  } = wizard;

  // Resumo ao lado do nome de uma etapa já concluída.
  const doneSummary: Partial<Record<CreateTournamentStepId, string>> = {
    setup: TOURNAMENT_FORMAT_LABELS[format],
    rules: maxTeamsNumber ? `${maxTeamsNumber} times` : undefined,
  };

  return (
    <nav
      aria-label={'Etapas'}
      className={'grid grid-cols-3 gap-4 border-b px-10 pt-6 pb-6'}
    >
      {steps.map((step, index) => {
        const isCurrent = step.id === currentStep;
        const isDone = !isCurrent && stepCompletion[step.id];

        return (
          <DrawerStepButton
            key={step.id}
            number={index + 1}
            label={step.label}
            summary={isDone ? doneSummary[step.id] : undefined}
            isCurrent={isCurrent}
            isDone={isDone}
            isReached={index <= furthestStepIndex}
            onClick={() => goToStep(step.id)}
          />
        );
      })}
    </nav>
  );
};
