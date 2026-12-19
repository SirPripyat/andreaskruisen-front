import { SidebarGroup, SidebarGroupLabel, SidebarMenu } from '@/components/ui';
import type { NavItem } from '@/shared/layout';
import { NavLinkItem } from './nav-link-item';

type NavMainProps = {
  items: NavItem[];
  activeUrl?: string;
};

export const NavMain = ({ items, activeUrl }: NavMainProps) => (
  <SidebarGroup>
    <SidebarGroupLabel
      className={
        'px-3 font-medium font-mono text-[11px] text-muted-foreground uppercase tracking-[0.08em]'
      }
    >
      Plataforma
    </SidebarGroupLabel>

    <SidebarMenu className={'gap-0.5'}>
      {items.map((item) => (
        <NavLinkItem
          key={item.url}
          item={item}
          isActive={item.url === activeUrl}
        />
      ))}
    </SidebarMenu>
  </SidebarGroup>
);
