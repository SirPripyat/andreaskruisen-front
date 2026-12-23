import { Button } from '@/components';
import { cn } from '@/lib';

type ChipGroupProps = {
  id: string;
  label: string;
  options: number[];
  value: number | undefined;
  onChange: (value: number) => void;
};

export const ChipGroup = ({
  id,
  label,
  options,
  value,
  onChange,
}: ChipGroupProps) => (
  <fieldset className={'flex flex-col gap-2.5'}>
    <legend id={id} className={'mb-2.5 font-semibold text-[13px]'}>
      {label}
    </legend>
    <div className={'flex flex-wrap gap-1.5'}>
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
              'h-9 min-w-11 cursor-pointer rounded-full border px-3 font-mono font-semibold text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring',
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
  </fieldset>
);
