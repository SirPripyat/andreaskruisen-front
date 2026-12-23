import { Button } from '@/components/ui';
import { cn } from '@/lib';
import {
  MARKET_OPERATIONS,
  type NegotiateMode,
} from '@/shared/features/transfers';

export const NegotiateModeSwitch = ({
  mode,
  onModeChange,
}: {
  mode: NegotiateMode;
  onModeChange: (mode: NegotiateMode) => void;
}) => (
  <div
    role={'tablist'}
    aria-label={'Tipo de operação'}
    className={'grid grid-cols-2 gap-1 rounded-full border bg-background p-1'}
  >
    {MARKET_OPERATIONS.map((operation) => {
      const active = operation.mode === mode;

      return (
        <Button
          variant={'unstyled'}
          key={operation.mode}
          type={'button'}
          role={'tab'}
          aria-selected={active}
          onClick={() => onModeChange(operation.mode)}
          className={cn(
            'flex h-10 items-center justify-center gap-2 rounded-full text-sm transition-colors',
            active
              ? 'bg-foreground font-semibold text-background'
              : 'text-muted-foreground hover:text-foreground',
          )}
        >
          <operation.icon aria-hidden={true} className={'size-4'} />
          {operation.title}
        </Button>
      );
    })}
  </div>
);
