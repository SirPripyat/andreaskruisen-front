import { MinusIcon, PlusIcon } from 'lucide-react';
import { Button } from '@/components/ui';
import { cn } from '@/lib';

type ScoreStepperProps = {
  value: number;
  teamName: string;
  readOnly: boolean;
  onIncrement: () => void;
  onDecrement: () => void;
  size?: 'default' | 'sm';
  valueClassName?: string;
};

export const ScoreStepper = ({
  value,
  teamName,
  readOnly,
  onIncrement,
  onDecrement,
  size = 'default',
  valueClassName,
}: ScoreStepperProps) => {
  const valueNode = (
    <span
      aria-live={'polite'}
      className={cn(
        'text-center font-black font-display tabular-nums leading-none',
        size === 'default' ? 'w-12 text-6xl' : 'w-10 text-4xl',
        valueClassName,
      )}
    >
      {value}
    </span>
  );

  if (readOnly) return valueNode;

  return (
    <div className={'flex items-center gap-1'}>
      <Button
        variant={'unstyled'}
        type={'button'}
        aria-label={`Remover gol do ${teamName}`}
        disabled={value === 0}
        onClick={onDecrement}
        className={
          'flex size-11 shrink-0 items-center justify-center rounded-full border border-border-strong bg-card text-foreground transition-colors active:bg-muted disabled:opacity-40'
        }
      >
        <MinusIcon className={'size-4'} />
      </Button>
      {valueNode}
      <Button
        variant={'unstyled'}
        type={'button'}
        aria-label={`Adicionar gol do ${teamName}`}
        onClick={onIncrement}
        className={cn(
          'flex size-11 shrink-0 items-center justify-center rounded-full transition-colors',
          size === 'default'
            ? 'bg-foreground text-background active:bg-foreground/80'
            : 'border border-border-strong bg-card text-foreground active:bg-muted',
        )}
      >
        <PlusIcon className={'size-4'} />
      </Button>
    </div>
  );
};
