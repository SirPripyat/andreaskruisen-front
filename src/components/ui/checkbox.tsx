import { Checkbox as CheckboxPrimitive } from '@base-ui/react/checkbox';
import { cn } from 'cn';
import { CheckIcon } from 'lucide-react';

const Checkbox = ({ className, ...props }: CheckboxPrimitive.Root.Props) => {
  return (
    <CheckboxPrimitive.Root
      data-slot={'checkbox'}
      className={cn(
        'peer inline-flex size-4 shrink-0 items-center justify-center rounded-lg border border-input shadow-xs outline-none transition-[color,background-color,border-color,box-shadow] not-data-disabled:hover:border-primary/60 not-data-disabled:hover:bg-primary/5 not-data-disabled:data-checked:hover:border-[color-mix(in_oklch,var(--color-primary),black_18%)] not-data-disabled:data-checked:hover:bg-[color-mix(in_oklch,var(--color-primary),black_18%)] focus-visible:ring-4 focus-visible:ring-ring/50 data-disabled:cursor-not-allowed data-disabled:opacity-50 data-checked:border-primary data-checked:bg-primary data-checked:text-primary-foreground cursor-pointer',
        className,
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot={'checkbox-indicator'}
        className={'flex items-center justify-center text-current'}
      >
        <CheckIcon className={'size-3'} />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
};

export { Checkbox };
