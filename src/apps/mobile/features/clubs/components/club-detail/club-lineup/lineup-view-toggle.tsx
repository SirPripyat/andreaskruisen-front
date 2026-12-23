import { Button } from '@/components/ui';
import { cn } from '@/lib';

export type LineupView = 'pitch' | 'depth';

const OPTIONS: { value: LineupView; label: string }[] = [
  { value: 'pitch', label: 'Campo' },
  { value: 'depth', label: 'Profundidade' },
];

type LineupViewToggleProps = {
  view: LineupView;
  onChange: (view: LineupView) => void;
};

export const LineupViewToggle = ({ view, onChange }: LineupViewToggleProps) => (
  <fieldset
    aria-label={'Visualização da escalação'}
    className={'m-0 flex min-w-0 rounded-full border bg-card p-0.75'}
  >
    {OPTIONS.map((option) => {
      const isActive = option.value === view;

      return (
        <Button
          key={option.value}
          variant={'unstyled'}
          type={'button'}
          aria-pressed={isActive}
          onClick={() => onChange(option.value)}
          className={cn(
            'h-8.5 flex-1 rounded-full font-semibold text-[13px] transition-colors',
            isActive
              ? 'bg-foreground text-background'
              : 'text-muted-foreground',
          )}
        >
          {option.label}
        </Button>
      );
    })}
  </fieldset>
);
