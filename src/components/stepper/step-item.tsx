import { CheckIcon } from 'lucide-react';
import { Button } from '@/components/ui';
import { cn } from '@/lib';
import type { StepperStep } from './stepper';

export type StepStatus = 'upcoming' | 'active' | 'done';

const STEP_BADGE_STYLES: Record<StepStatus, string> = {
  upcoming: 'border-[1.5px] border-border-strong text-muted-foreground',
  active: 'bg-accent text-accent-foreground',
  done: 'bg-success-surface text-success',
};

export const getStepStatus = (
  isActive: boolean,
  isDone: boolean,
): StepStatus => {
  if (isActive) return 'active';
  if (isDone) return 'done';
  return 'upcoming';
};

type StepItemProps<TStepId extends string> = {
  step: StepperStep<TStepId>;
  status: StepStatus;
  isUnlocked: boolean;
  onStepClick: (stepId: TStepId) => void;
  index: number;
};

export const StepItem = <TStepId extends string>({
  step,
  status,
  isUnlocked,
  onStepClick,
  index,
}: StepItemProps<TStepId>) => (
  <Button
    variant={'unstyled'}
    type={'button'}
    disabled={!isUnlocked}
    aria-current={status === 'active' ? 'step' : undefined}
    onClick={() => onStepClick(step.id)}
    className={cn(
      'flex shrink-0 items-center gap-2 rounded-md text-[13px] transition-colors disabled:cursor-not-allowed disabled:opacity-50',
      status === 'active'
        ? 'font-semibold text-foreground'
        : 'font-medium text-muted-foreground hover:text-foreground',
    )}
  >
    <span
      className={cn(
        'flex size-6 shrink-0 items-center justify-center rounded-full font-mono text-xs',
        STEP_BADGE_STYLES[status],
      )}
    >
      {status === 'done' ? (
        <CheckIcon className={'size-3.5'} strokeWidth={2.5} />
      ) : (
        index + 1
      )}
    </span>
    {step.label}
  </Button>
);
