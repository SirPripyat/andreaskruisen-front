import { cn } from 'cn';
import { Fragment } from 'react';
import { getStepStatus, StepItem } from './step-item';

export type StepperStep<TStepId extends string> = {
  id: TStepId;
  label: string;
};

type StepperProps<TStepId extends string> = {
  steps: readonly StepperStep<TStepId>[];
  currentStepId: TStepId;
  isStepDone: (stepId: TStepId) => boolean;
  isStepUnlocked: (stepIndex: number) => boolean;
  onStepClick: (stepId: TStepId) => void;
  className?: string;
};

// Círculos numerados ligados por linhas (verde depois de uma etapa
// concluída). Versão do desktop — no app mobile os wizards usam
// WizardStepDots (src/apps/mobile/components/wizard).
export const Stepper = <TStepId extends string>({
  steps,
  currentStepId,
  isStepDone,
  isStepUnlocked,
  onStepClick,
  className,
}: StepperProps<TStepId>) => {
  const statuses = steps.map((step) =>
    getStepStatus(step.id === currentStepId, isStepDone(step.id)),
  );

  return (
    <nav aria-label={'Etapas'} className={className}>
      <ol className={'flex items-center gap-2.5'}>
        {steps.map((step, index) => (
          <Fragment key={step.id}>
            {index > 0 && (
              <li
                aria-hidden={'true'}
                className={cn(
                  'h-0.5 min-w-4 flex-1 rounded-full',
                  statuses[index - 1] === 'done' ? 'bg-success' : 'bg-border',
                )}
              />
            )}
            <li>
              <StepItem
                step={step}
                index={index}
                status={statuses[index]}
                isUnlocked={isStepUnlocked(index)}
                onStepClick={onStepClick}
              />
            </li>
          </Fragment>
        ))}
      </ol>
    </nav>
  );
};
