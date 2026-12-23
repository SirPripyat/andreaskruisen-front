import {
  MVP_STAGE_STEPS,
  type MvpElectionStage,
} from '@/features/season/mvp-election';
import { cn } from '@/lib';

type MvpStageStepsProps = {
  stage: MvpElectionStage;
};

export const MvpStageSteps = ({ stage }: MvpStageStepsProps) => {
  const currentIndex = MVP_STAGE_STEPS.findIndex(
    (step) => step.stage === stage,
  );

  return (
    <ol className={'grid grid-cols-3 gap-1.5'}>
      {MVP_STAGE_STEPS.map((step, index) => (
        <li
          key={step.stage}
          aria-current={index === currentIndex ? 'step' : undefined}
          className={'flex flex-col gap-1.5'}
        >
          <span
            aria-hidden={true}
            className={cn(
              'h-1 rounded-full',
              index < currentIndex && 'bg-success',
              index === currentIndex && 'bg-accent',
              index > currentIndex && 'bg-border',
            )}
          />
          <span
            className={cn(
              'text-xs',
              index === currentIndex
                ? 'font-semibold text-foreground'
                : 'text-muted-foreground',
            )}
          >
            {step.label}
          </span>
        </li>
      ))}
    </ol>
  );
};
