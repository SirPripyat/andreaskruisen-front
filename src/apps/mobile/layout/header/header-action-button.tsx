import {
  DicesIcon,
  EllipsisVerticalIcon,
  PlusIcon,
  SlidersHorizontalIcon,
} from 'lucide-react';
import { Button } from '@/components/ui';
import { cn } from '@/lib';
import type { HeaderAction, HeaderActionIcon } from '@/shared/layout';

const ICONS: Record<HeaderActionIcon, typeof PlusIcon> = {
  plus: PlusIcon,
  more: EllipsisVerticalIcon,
  filter: SlidersHorizontalIcon,
  dice: DicesIcon,
};

type HeaderActionButtonProps = {
  action: HeaderAction;
  variant: 'large' | 'compact';
};

export const HeaderActionButton = ({
  action,
  variant,
}: HeaderActionButtonProps) => {
  const icon = action.icon ?? 'plus';
  const isMore = icon === 'more';
  const Icon = ICONS[icon];
  const hasBadge = (action.badge ?? 0) > 0;

  return (
    <Button
      variant={'unstyled'}
      type={'button'}
      aria-label={
        hasBadge ? `${action.label} (${action.badge} ativos)` : action.label
      }
      disabled={action.disabled}
      onClick={action.onClick}
      className={cn(
        'relative flex size-11 shrink-0 items-center justify-center rounded-full transition-transform active:scale-95 disabled:pointer-events-none disabled:opacity-40',
        variant === 'large'
          ? 'bg-accent text-accent-foreground shadow-[0_6px_16px_color-mix(in_oklab,var(--color-accent)_30%,transparent)]'
          : isMore
            ? 'text-foreground active:bg-muted'
            : 'text-accent',
      )}
    >
      <Icon
        aria-hidden={true}
        className={variant === 'large' ? 'size-5.5' : 'size-6'}
        strokeWidth={icon === 'plus' ? 2.5 : 2.25}
      />
      {hasBadge && (
        <span
          aria-hidden={true}
          className={cn(
            'absolute grid h-4.5 min-w-4.5 place-items-center rounded-full px-1 font-mono font-semibold text-[11px] tabular-nums',
            variant === 'large'
              ? '-top-0.5 -right-0.5 bg-foreground text-background ring-2 ring-card'
              : 'top-1 right-0.5 bg-accent text-accent-foreground',
          )}
        >
          {action.badge}
        </span>
      )}
    </Button>
  );
};
