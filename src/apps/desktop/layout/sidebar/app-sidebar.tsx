import type { ComponentProps } from 'react';
import { useLocation } from 'react-router';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
  SidebarTrigger,
} from '@/components';
import type { Me } from '@/features/auth';
import { adminNavItems, findActiveNavUrl, mainNavItems } from '@/shared/layout';
import { NavConfig } from './nav-config';
import { NavMain } from './nav-main';
import { UserMenu } from './user-menu';

type AppSidebarProps = ComponentProps<typeof Sidebar> & {
  user: Omit<Me, 'id'>;
};

export const AppSidebar = ({ user, ...props }: AppSidebarProps) => {
  const { pathname } = useLocation();

  const adminItems = adminNavItems.filter((item) =>
    item.roles.includes(user.role),
  );

  const activeUrl = findActiveNavUrl(
    pathname,
    [...mainNavItems, ...adminItems].map((item) => item.url),
  );

  return (
    <Sidebar collapsible={'icon'} variant={'inset'} {...props}>
      <SidebarHeader
        className={
          'flex-row items-center gap-2.5 px-2 pt-3 group-data-[collapsible=icon]:flex-col group-data-[collapsible=icon]:px-0'
        }
      >
        <img
          src={'/logo-flagband-square.svg'}
          alt={''}
          className={'size-8.5 shrink-0 rounded-md'}
        />
        <span
          className={
            'min-w-0 flex-1 truncate font-display font-extrabold text-[19px] uppercase leading-none tracking-[0.02em] group-data-[collapsible=icon]:hidden'
          }
        >
          Andreaskruisen
        </span>
        <SidebarTrigger className={'shrink-0 text-muted-foreground'} />
      </SidebarHeader>

      <SidebarContent className={'gap-3'}>
        <NavMain items={mainNavItems} activeUrl={activeUrl} />

        <NavConfig items={adminItems} activeUrl={activeUrl} />
      </SidebarContent>

      <SidebarFooter className={'border-sidebar-border border-t'}>
        <UserMenu user={user} />
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
};
