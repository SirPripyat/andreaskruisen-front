import { Menu as MenuPrimitive } from '@base-ui/react/menu';
import { ChevronRightIcon } from 'lucide-react';
import { cn } from '@/lib';
import type { MarketOperation } from '@/shared/features/transfers';

type OperationMenuItemProps = {
  operation: MarketOperation;
  onClick: () => void;
};

export const OperationMenuItem = ({
  operation,
  onClick,
}: OperationMenuItemProps) => (
  <MenuPrimitive.Item
    onClick={onClick}
    className={
      'flex cursor-pointer items-center gap-3.5 rounded-[14px] border bg-background p-3.5 outline-none transition-colors hover:border-border-strong hover:bg-muted data-highlighted:border-border-strong data-highlighted:bg-muted'
    }
  >
    <span
      className={cn(
        'grid size-12 shrink-0 place-items-center rounded-[14px]',
        operation.tileClassName,
      )}
    >
      <operation.icon aria-hidden={true} className={'size-6'} />
    </span>
    <span className={'flex min-w-0 flex-1 flex-col gap-0.5'}>
      <span className={'font-semibold text-[15px]'}>{operation.title}</span>
      <span className={'text-[13px] text-muted-foreground leading-4.5'}>
        {operation.description}
      </span>
    </span>
    <ChevronRightIcon
      aria-hidden={true}
      className={'size-4.5 shrink-0 text-muted-foreground'}
    />
  </MenuPrimitive.Item>
);
