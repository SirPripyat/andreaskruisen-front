import { Link } from 'react-router';
import { SidebarMenuButton, SidebarMenuItem } from '@/components/ui';
import type { NavItem } from '@/shared/layout';

const NAV_BUTTON_CLASS =
  'h-10 gap-3 rounded-[10px] px-3 text-muted-foreground transition-[background-color,color] hover:bg-sidebar-accent hover:text-foreground data-active:bg-accent data-active:font-display data-active:font-extrabold data-active:text-[17px] data-active:text-accent-foreground data-active:uppercase data-active:tracking-[0.03em] data-active:hover:bg-accent data-active:hover:text-accent-foreground [&_svg]:size-5 data-active:[&_svg]:stroke-[2.25] group-data-[collapsible=icon]:size-10! group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:p-0! group-data-[collapsible=icon]:[&>span]:hidden';

type NavLinkItemProps = {
  item: NavItem;
  isActive: boolean;
};

export const NavLinkItem = ({ item, isActive }: NavLinkItemProps) => (
  <SidebarMenuItem>
    <SidebarMenuButton
      isActive={isActive}
      tooltip={item.title}
      className={NAV_BUTTON_CLASS}
      render={
        <Link to={item.url} aria-current={isActive ? 'page' : undefined} />
      }
    >
      <item.icon aria-hidden={true} />
      <span>{item.title}</span>
    </SidebarMenuButton>
  </SidebarMenuItem>
);
