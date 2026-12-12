import {
  BottomSheet,
  BottomSheetBody,
  BottomSheetHeader,
} from '@/apps/mobile/components';
import type { AdminNavItem, NavItem } from '@/shared/layout';
import { NavGroup } from './nav-group';

type MoreItemsSheetProps = {
  isMoreItemsOpen: boolean;
  toggleMoreItems: () => void;
  overflowMainItems: NavItem[];
  overflowAdminItems: AdminNavItem[];
};

export const MoreItemsSheet = ({
  isMoreItemsOpen,
  toggleMoreItems,
  overflowAdminItems,
  overflowMainItems,
}: MoreItemsSheetProps) => {
  return (
    <BottomSheet open={isMoreItemsOpen} onOpenChange={toggleMoreItems}>
      <BottomSheetHeader title={'Mais'} />

      <BottomSheetBody className={'flex flex-col gap-6 pb-4'}>
        <NavGroup items={overflowMainItems} onNavigate={toggleMoreItems} />

        {overflowAdminItems.length > 0 && (
          <div className={'flex flex-col gap-1.5'}>
            <p
              className={
                'px-3 font-semibold text-muted-foreground text-xs uppercase tracking-wide'
              }
            >
              Administração
            </p>
            <NavGroup items={overflowAdminItems} onNavigate={toggleMoreItems} />
          </div>
        )}
      </BottomSheetBody>
    </BottomSheet>
  );
};
