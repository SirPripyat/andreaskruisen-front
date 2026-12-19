import { Button } from '@/components/ui';
import { cn } from '@/lib';
import type { MarketOperation } from '@/shared/features/transfers';

type OperationCardProps = {
  operation: MarketOperation;
  disabled: boolean;
  onClick: () => void;
};

export const OperationCard = ({
  operation,
  disabled,
  onClick,
}: OperationCardProps) => (
  <Button
    variant={'unstyled'}
    type={'button'}
    disabled={disabled}
    onClick={onClick}
    className={
      'flex size-full flex-col items-start gap-3 rounded-2xl border bg-card p-5 text-left transition-colors hover:border-border-strong hover:bg-muted disabled:pointer-events-none'
    }
  >
    <span
      className={cn(
        'grid size-11 place-items-center rounded-xl',
        operation.tileClassName,
      )}
    >
      <operation.icon aria-hidden={true} className={'size-5.5'} />
    </span>
    <span
      className={
        'font-display font-extrabold text-[22px] uppercase leading-[1.05]'
      }
    >
      {operation.title}
    </span>
    <span className={'text-[13px] text-muted-foreground leading-[1.45]'}>
      {operation.description}
    </span>
  </Button>
);
