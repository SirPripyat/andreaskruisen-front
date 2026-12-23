import { CheckIcon } from 'lucide-react';
import { Button } from '@/components';
import {
  TOURNAMENT_FORMAT_LABELS,
  type TournamentFormat,
} from '@/features/season/tournaments';
import { cn } from '@/lib';
import { TOURNAMENT_FORMAT_ICONS } from '@/shared/features/tournaments';
import { DRAWER_FORMAT_DETAILS } from '../../../utils';

type FormatCardProps = {
  format: TournamentFormat;
  selected: boolean;
  onSelect: () => void;
};

export const FormatCard = ({ format, selected, onSelect }: FormatCardProps) => {
  const Icon = TOURNAMENT_FORMAT_ICONS[format];
  const { description, foot, isNew } = DRAWER_FORMAT_DETAILS[format];

  return (
    <Button
      variant={'unstyled'}
      type={'button'}
      aria-pressed={selected}
      onClick={onSelect}
      className={cn(
        'relative flex cursor-pointer flex-col items-start gap-2.5 rounded-2xl border p-4.5 text-left outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring',
        selected
          ? 'border-accent bg-accent/10'
          : 'border-border bg-background/50 hover:border-border-strong',
      )}
    >
      {selected && (
        <span
          aria-hidden={'true'}
          className={
            'absolute top-4 right-4 grid size-5.5 place-items-center rounded-full bg-accent text-accent-foreground'
          }
        >
          <CheckIcon className={'size-3.5'} strokeWidth={3} />
        </span>
      )}
      {isNew && !selected && (
        <span
          className={
            'absolute top-4.5 right-4.5 rounded-full bg-accent-surface px-2 py-0.5 font-mono font-semibold text-[10px] text-accent uppercase tracking-[0.08em]'
          }
        >
          {'Novo'}
        </span>
      )}
      <span
        className={cn(
          'grid size-10 place-items-center rounded-xl bg-surface-raised text-muted-foreground',
          selected && 'bg-accent text-accent-foreground',
        )}
      >
        <Icon className={'size-4'} />
      </span>
      <span
        className={
          'font-display font-extrabold text-2xl uppercase leading-[0.95]'
        }
      >
        {TOURNAMENT_FORMAT_LABELS[format]}
      </span>
      <span className={'text-[13px] text-muted-foreground leading-[1.45]'}>
        {description}
      </span>
      <span
        className={cn(
          'font-mono text-[11px] text-muted-foreground',
          selected && 'text-accent',
        )}
      >
        {foot}
      </span>
    </Button>
  );
};
