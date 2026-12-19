import { Field, FieldLabel } from '@/components';
import { Button } from '@/components/ui';
import { cn } from '@/lib';

export type ChipPickerProps = {
  label: string;
  htmlId: string;
  options: number[];
  value: number;
  onChange: (value: number) => void;
};

export const ChipPicker = ({
  label,
  htmlId,
  options,
  value,
  onChange,
}: ChipPickerProps) => (
  <Field>
    <FieldLabel htmlFor={htmlId}>{label}</FieldLabel>
    <div id={htmlId} className={'flex flex-wrap items-center gap-2'}>
      {options.map((option) => {
        const selected = option === value;
        return (
          <Button
            variant={'unstyled'}
            key={option}
            type={'button'}
            aria-pressed={selected}
            onClick={() => onChange(option)}
            className={cn(
              'flex h-8 min-w-10 items-center justify-center rounded-md border px-2.5 font-mono font-semibold text-sm transition-colors',
              selected
                ? 'border-accent bg-accent text-accent-foreground'
                : 'border-border-strong hover:border-accent',
            )}
          >
            {option}
          </Button>
        );
      })}
    </div>
  </Field>
);
