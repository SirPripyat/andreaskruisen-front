import {
  DicesIcon,
  EllipsisVerticalIcon,
  PlusIcon,
  SlidersHorizontalIcon,
} from 'lucide-react';
import { Button } from '@/components';
import { cn } from '@/lib';
import {
  type HeaderActionIcon,
  useHeaderActionStore,
  useHeaderRoute,
} from '@/shared/layout';
import { HeaderBackButton } from './header-back-button';
import { HeaderStatusChips } from './header-status-chips';

const ICONS: Record<HeaderActionIcon, typeof PlusIcon> = {
  plus: PlusIcon,
  more: EllipsisVerticalIcon,
  filter: SlidersHorizontalIcon,
  dice: DicesIcon,
};

type DesktopHeaderProps = {
  isScrolled: boolean;
};

export const DesktopHeader = ({ isScrolled }: DesktopHeaderProps) => {
  const { title, isDetail, back } = useHeaderRoute();
  const action = useHeaderActionStore((s) => s.action);

  const icon = action?.icon ?? 'plus';
  const Icon = ICONS[icon];

  return (
    <header
      className={cn(
        'sticky top-0 z-30 -mx-4 mb-2 border-b transition-[background-color,border-color] duration-200',
        isScrolled
          ? 'border-border bg-card/85 backdrop-blur-xl'
          : 'border-transparent bg-card',
      )}
    >
      <div
        className={
          'mx-auto flex h-16 w-full max-w-408 items-center justify-between gap-4 px-4'
        }
      >
        <div className={'flex min-w-0 items-center gap-4'}>
          {isDetail && back && <HeaderBackButton back={back} />}
          <span className={'truncate font-semibold text-[17px]'}>{title}</span>
          <HeaderStatusChips />
        </div>

        <div
          inert={!isScrolled}
          className={cn(
            'flex shrink-0 items-center transition-[opacity,translate] duration-200',
            isScrolled
              ? 'translate-y-0 opacity-100'
              : 'pointer-events-none -translate-y-1 opacity-0',
          )}
        >
          {action && (
            <Button
              type={'button'}
              data-header-action={true}
              onClick={action.onClick}
              disabled={action.disabled}
              variant="ghost"
            >
              <Icon aria-hidden={true} className={'size-5'} strokeWidth={2} />
              {action.label}
            </Button>
          )}
        </div>
      </div>
    </header>
  );
};
