import { Button } from '@/components/ui';
import { cn } from '@/lib';

const OPTIONS = [
  { value: false, label: 'Só titulares' },
  { value: true, label: 'Com reservas' },
];

type LineupReservesToggleProps = {
  showReserves: boolean;
  onChange: (showReserves: boolean) => void;
};

// Alterna o campo entre só os titulares e titulares + reservas imediatos.
export const LineupReservesToggle = ({
  showReserves,
  onChange,
}: LineupReservesToggleProps) => (
  <fieldset
    aria-label={'O que mostrar no campo'}
    className={'m-0 inline-flex min-w-0 rounded-full border bg-card p-0.75'}
  >
    {OPTIONS.map((option) => {
      const isActive = option.value === showReserves;

      return (
        <Button
          key={option.label}
          variant={'unstyled'}
          type={'button'}
          aria-pressed={isActive}
          onClick={() => onChange(option.value)}
          className={cn(
            'h-7.5 rounded-full px-3.5 font-semibold text-[13px] transition-colors',
            isActive
              ? 'bg-foreground text-background'
              : 'text-muted-foreground hover:text-foreground',
          )}
        >
          {option.label}
        </Button>
      );
    })}
  </fieldset>
);
