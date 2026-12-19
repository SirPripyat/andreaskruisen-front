import { CheckIcon, TrophyIcon } from 'lucide-react';
import type { PhaseStep, PhaseStepState } from '@/features/season/tournaments';
import { getShortPhaseName } from '@/features/season/tournaments';
import { cn } from '@/lib';

const DOT_CLASSES: Record<PhaseStepState, string> = {
  now: 'bg-accent text-accent-foreground ring-4 ring-accent-surface',
  done: 'bg-success text-background',
  crowned: 'bg-value text-background',
  pending: 'border-2 border-border-strong bg-card text-muted-foreground',
};

const LABEL_CLASSES: Record<PhaseStepState, string> = {
  now: 'text-foreground',
  done: 'text-success',
  crowned: 'text-value',
  pending: 'text-muted-foreground',
};

const isReached = (state: PhaseStepState) =>
  state === 'done' || state === 'crowned';

type PhaseStepsProps = {
  steps: PhaseStep[];
};

export const PhaseSteps = ({ steps }: PhaseStepsProps) => (
  <ol className={'flex'}>
    {steps.map((step, index) => (
      <li
        key={step.id}
        className={'relative flex min-w-0 flex-1 flex-col items-center gap-1.5'}
      >
        {index > 0 && (
          <span
            aria-hidden={true}
            className={cn(
              'absolute top-3 right-1/2 h-0.5 w-full',
              isReached(step.state) ? 'bg-success' : 'bg-border-strong',
            )}
          />
        )}

        <span
          className={cn(
            'relative z-10 grid size-6.5 place-items-center rounded-full font-mono font-semibold text-[11px]',
            DOT_CLASSES[step.state],
          )}
        >
          {step.state === 'done' && (
            <CheckIcon className={'size-3.5'} strokeWidth={3} />
          )}
          {step.state === 'crowned' && <TrophyIcon className={'size-3.5'} />}
          {(step.state === 'now' || step.state === 'pending') && index + 1}
        </span>

        <span
          className={cn(
            'max-w-full truncate px-0.5 font-semibold text-[11px]',
            LABEL_CLASSES[step.state],
          )}
        >
          {getShortPhaseName(step.label)}
        </span>
      </li>
    ))}
  </ol>
);
