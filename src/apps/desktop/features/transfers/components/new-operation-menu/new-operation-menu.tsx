import { DropdownMenu, DropdownMenuContent } from '@/components/ui';
import type { NegotiationWindow } from '@/features/admin/negotiation-window';
import {
  MARKET_OPERATIONS,
  type NegotiateMode,
} from '@/shared/features/transfers';
import { NewOperationMenuHeader } from './new-operation-menu-header';
import { OperationMenuItem } from './operation-menu-item';

type NewOperationMenuProps = {
  open: boolean;
  anchor: HTMLElement | null;
  onOpenChange: (open: boolean) => void;
  openWindow: NegotiationWindow | null;
  coins: number | undefined;
  onSelect: (mode: NegotiateMode) => void;
};

export const NewOperationMenu = ({
  open,
  anchor,
  onOpenChange,
  openWindow,
  coins,
  onSelect,
}: NewOperationMenuProps) => (
  <DropdownMenu open={open} onOpenChange={onOpenChange}>
    <DropdownMenuContent
      anchor={anchor}
      align={'end'}
      sideOffset={10}
      className={
        'flex w-105 flex-col gap-2.5 rounded-[18px] border border-border-strong bg-card p-4 shadow-[0_24px_60px_rgba(0,0,0,.55)] ring-0'
      }
    >
      <NewOperationMenuHeader openWindow={openWindow} coins={coins} />
      {MARKET_OPERATIONS.map((operation) => (
        <OperationMenuItem
          key={operation.mode}
          operation={operation}
          onClick={() => onSelect(operation.mode)}
        />
      ))}
    </DropdownMenuContent>
  </DropdownMenu>
);
