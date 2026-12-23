import { MinusIcon, PlusIcon } from 'lucide-react';
import { Button } from '@/components';
import type { QuotaConfederation } from '@/features/season/tournaments';
import { cn } from '@/lib';
import { QUOTA_BAR_CLASSES } from '@/shared/features/tournaments';

type QuotaStepperCardProps = {
  confederation: QuotaConfederation;
  value: number;
  canAdd: boolean;
  onChange: (value: number) => void;
};

export const QuotaStepperCard = ({
  confederation,
  value,
  canAdd,
  onChange,
}: QuotaStepperCardProps) => (
  <div
    className={cn(
      'flex flex-col gap-2 rounded-[10px] border px-3 py-2.5',
      value > 0 && 'border-accent/40 bg-accent/8',
    )}
  >
    <div className={'flex items-center gap-2'}>
      <span
        aria-hidden={'true'}
        className={cn('size-2 rounded-full', QUOTA_BAR_CLASSES[confederation])}
      />
      <span className={'font-mono font-semibold text-xs'}>{confederation}</span>
    </div>
    <div className={'flex items-center justify-between'}>
      <Button
        type={'button'}
        variant={'outline'}
        size={'icon'}
        aria-label={`Remover vaga de ${confederation}`}
        disabled={value <= 0}
        onClick={() => onChange(value - 1)}
      >
        <MinusIcon />
      </Button>
      <span
        className={
          'font-display font-extrabold text-[26px] tabular-nums leading-[0.95]'
        }
      >
        {value}
      </span>
      <Button
        type={'button'}
        variant={'outline'}
        size={'icon'}
        aria-label={`Adicionar vaga de ${confederation}`}
        disabled={!canAdd}
        onClick={() => onChange(value + 1)}
      >
        <PlusIcon />
      </Button>
    </div>
  </div>
);
