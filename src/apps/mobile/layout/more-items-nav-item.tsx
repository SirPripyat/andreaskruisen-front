import { MenuIcon } from 'lucide-react';
import { Button } from '@/components/ui';
import { cn } from '@/lib';

type MoreItemsNavItemProps = {
  isActive: boolean;
  toggleMoreItems: () => void;
};

export const MoreItemsNavItem = ({
  isActive,
  toggleMoreItems,
}: MoreItemsNavItemProps) => (
  <Button
    variant={'unstyled'}
    type={'button'}
    aria-label={'Mais'}
    aria-current={isActive ? 'page' : undefined}
    onClick={toggleMoreItems}
    className={cn(
      'flex h-10 shrink-0 items-center justify-center rounded-[10px] transition-[background-color,color,transform] active:scale-95',
      isActive
        ? 'gap-2 bg-accent pr-4.5 pl-3.5 text-accent-foreground'
        : 'w-10 text-[var(--p-mist-300)]',
    )}
  >
    <MenuIcon
      aria-hidden={true}
      className={isActive ? 'size-5.5' : 'size-6'}
      strokeWidth={isActive ? 2.25 : 2}
    />
    {isActive && (
      <span
        className={
          'font-display font-extrabold text-lg uppercase leading-none tracking-[0.03em]'
        }
      >
        Mais
      </span>
    )}
  </Button>
);
