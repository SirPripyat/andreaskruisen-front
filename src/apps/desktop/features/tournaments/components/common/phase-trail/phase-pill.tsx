import { CheckIcon, TrophyIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import {
  getShortPhaseName,
  type PhaseStep,
  type PhaseStepState,
} from '@/features/season/tournaments';
import { cn } from '@/lib';
import { Line } from './line';

const STEP_CLASSES: Record<PhaseStepState, string> = {
  now: 'bg-accent-surface text-accent',
  done: 'bg-success-surface text-success',
  crowned: 'bg-warning-surface text-value',
  pending: 'border border-border-strong border-dashed text-muted-foreground',
};

type PhasePillProps = {
  step: PhaseStep;
  index: number;
};

type PhaseStepIcon = Exclude<PhaseStepState, 'pending'>;

const stepIcon: Record<PhaseStepIcon, ReactNode> = {
  now: (
    <span
      className={
        'size-1.5 animate-pulse rounded-full bg-accent ring-3 ring-accent/20'
      }
    />
  ),
  done: <CheckIcon className={'size-3.5'} strokeWidth={3} />,
  crowned: <TrophyIcon className={'size-3.5'} />,
};

export const PhasePill = ({ step, index }: PhasePillProps) => {
  return (
    <li className={'flex items-center gap-2'}>
      {index > 0 && <Line />}
      <span
        className={cn(
          'inline-flex h-7.5 items-center gap-1.5 rounded-full px-3 font-semibold text-xs',
          STEP_CLASSES[step.state],
        )}
      >
        {step.state !== 'pending' && stepIcon[step.state]}
        {getShortPhaseName(step.label)}
      </span>
    </li>
  );
};
