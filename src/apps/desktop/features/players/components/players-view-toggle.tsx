import { LayoutGridIcon, ListIcon } from 'lucide-react';
import { Button } from '@/components/ui';
import { cn } from '@/lib';

export type PlayersView = 'list' | 'cards';

const OPTIONS = [
  { value: 'list', label: 'Lista', Icon: ListIcon },
  { value: 'cards', label: 'Cards', Icon: LayoutGridIcon },
] as const;

type PlayersViewToggleProps = {
  value: PlayersView;
  onChange: (value: PlayersView) => void;
};

export const PlayersViewToggle = ({
  value,
  onChange,
}: PlayersViewToggleProps) => (
  <fieldset
    aria-label={'Visualização'}
    className={'flex gap-0.5 rounded-full border bg-card p-0.75'}
  >
    {OPTIONS.map(({ value: option, label, Icon }) => (
      <Button
        variant={'unstyled'}
        key={option}
        type={'button'}
        aria-pressed={value === option}
        onClick={() => onChange(option)}
        className={cn(
          'inline-flex h-8.5 items-center gap-1.5 rounded-full px-3 font-semibold text-[13px] transition-colors',
          value === option
            ? 'bg-border text-foreground'
            : 'text-muted-foreground hover:text-foreground',
        )}
      >
        <Icon className={'size-4'} />
        {label}
      </Button>
    ))}
  </fieldset>
);
