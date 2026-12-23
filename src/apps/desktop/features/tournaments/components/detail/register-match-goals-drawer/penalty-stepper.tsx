import { MinusIcon, PlusIcon } from 'lucide-react';
import type { UseFormRegisterReturn } from 'react-hook-form';
import { Button } from '@/components/ui';
import { cn } from '@/lib';

type PenaltyStepperProps = {
  id: string;
  teamName: string;
  value: string;
  isWinner: boolean;
  isInvalid: boolean;
  register: UseFormRegisterReturn;
  onChange: (value: string) => void;
  className?: string;
};

export const PenaltyStepper = ({
  id,
  teamName,
  value,
  isWinner,
  isInvalid,
  register,
  onChange,
  className,
}: PenaltyStepperProps) => {
  const current = Number(value) || 0;

  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <Button
        type={'button'}
        variant={'outline'}
        size={'icon-lg'}
        aria-label={`Diminuir pênaltis do ${teamName}`}
        disabled={current <= 0}
        onClick={() => onChange(String(Math.max(0, current - 1)))}
      >
        <MinusIcon />
      </Button>
      <label htmlFor={id} className={'sr-only'}>
        {`Pênaltis do ${teamName}`}
      </label>
      <input
        id={id}
        type={'number'}
        min={0}
        inputMode={'numeric'}
        aria-invalid={isInvalid}
        className={cn(
          'h-13 w-16 rounded-xl border border-border-strong bg-surface text-center font-display font-extrabold text-[32px] tabular-nums outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 [&::-webkit-inner-spin-button]:appearance-none',
          isWinner && 'border-success text-success',
          isInvalid && 'border-accent',
        )}
        {...register}
      />
      <Button
        type={'button'}
        variant={'outline'}
        size={'icon-lg'}
        aria-label={`Aumentar pênaltis do ${teamName}`}
        onClick={() => onChange(String(current + 1))}
      >
        <PlusIcon />
      </Button>
    </div>
  );
};
