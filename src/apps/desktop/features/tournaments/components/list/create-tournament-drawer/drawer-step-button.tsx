import { CheckIcon } from 'lucide-react';
import { Button } from '@/components';
import { cn } from '@/lib';

type DrawerStepButtonProps = {
  number: number;
  label: string;
  summary?: string;
  isCurrent: boolean;
  isDone: boolean;
  // Já liberada (dá pra voltar/avançar até ela clicando).
  isReached: boolean;
  onClick: () => void;
};

export const DrawerStepButton = ({
  number,
  label,
  summary,
  isCurrent,
  isDone,
  isReached,
  onClick,
}: DrawerStepButtonProps) => (
  <Button
    variant={'unstyled'}
    type={'button'}
    aria-current={isCurrent ? 'step' : undefined}
    disabled={!isReached}
    onClick={onClick}
    className={
      'flex cursor-pointer flex-col gap-2.5 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-default'
    }
  >
    <span
      aria-hidden={'true'}
      className={cn(
        'h-1 rounded-full bg-border',
        (isCurrent || isDone) && 'bg-accent',
      )}
    />
    <span
      className={cn(
        'flex items-center gap-2.5',
        !isCurrent && !isDone && 'text-muted-foreground',
      )}
    >
      {isDone ? (
        <CheckIcon
          aria-hidden={'true'}
          className={'size-3.5 text-success'}
          strokeWidth={3}
        />
      ) : (
        <span
          className={cn(
            'font-mono font-semibold text-xs',
            isCurrent && 'text-accent',
          )}
        >
          {String(number).padStart(2, '0')}
        </span>
      )}
      <span className={'font-semibold text-sm'}>{label}</span>
      {summary && (
        <span className={'truncate font-mono text-muted-foreground text-xs'}>
          {summary}
        </span>
      )}
    </span>
  </Button>
);
