import { SidebarGroup, SidebarGroupLabel, SidebarMenu } from '@/components/ui';
import type { AdminNavItem } from '@/shared/layout';
import { NavLinkItem } from './nav-link-item';

type NavConfigProps = {
  items: AdminNavItem[];
  activeUrl?: string;
};

export const NavConfig = ({ items, activeUrl }: NavConfigProps) => {
  if (items.length === 0) return null;

  return (
    <SidebarGroup className={'border-sidebar-border border-t'}>
      <SidebarGroupLabel
        className={
          'px-3 font-medium font-mono text-[11px] text-muted-foreground uppercase tracking-[0.08em]'
        }
      >
        Administração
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
};
