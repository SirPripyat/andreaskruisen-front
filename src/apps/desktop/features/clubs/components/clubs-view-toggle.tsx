import { LayoutGridIcon, ListIcon } from 'lucide-react';
import { Button } from '@/components/ui';
import { cn } from '@/lib';

export type ClubsView = 'grid' | 'table';

const OPTIONS = [
  { value: 'grid', label: 'Grade', Icon: LayoutGridIcon },
  { value: 'table', label: 'Tabela', Icon: ListIcon },
] as const;

type ClubsViewToggleProps = {
  value: ClubsView;
  onChange: (value: ClubsView) => void;
};

export const ClubsViewToggle = ({ value, onChange }: ClubsViewToggleProps) => (
  <fieldset
    aria-label={'Modo de exibição'}
    className={'flex gap-0.5 rounded-full border bg-background/60 p-0.75'}
  >
    {OPTIONS.map(({ value: option, label, Icon }) => (
      <Button
        variant={'unstyled'}
        key={option}
        type={'button'}
        aria-pressed={value === option}
        onClick={() => onChange(option)}
        className={cn(
          'inline-flex h-8 items-center gap-1.5 rounded-full px-3 font-semibold text-[13px] transition-colors',
          value === option
            ? 'bg-foreground text-background'
            : 'text-muted-foreground hover:text-foreground',
        )}
      >
        <Icon className={'size-3.5'} />
        {label}
      </Button>
    ))}
  </fieldset>
);
