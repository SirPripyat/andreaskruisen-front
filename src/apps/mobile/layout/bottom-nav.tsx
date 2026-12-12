import { ShieldIcon } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router';
import type { Me } from '@/features/auth';
import { cn } from '@/lib';
import { adminNavItems, mainNavItems, type NavItem } from '@/shared/layout';
import { MoreItemsNavItem } from './more-items-nav-item';
import { MoreItemsSheet } from './more-items-sheet';

const PRIMARY_ITEM_COUNT = 4;
const MY_CLUB_INDEX = 3;

const isRouteActive = (pathname: string, url: string) =>
  url === '/'
    ? pathname === '/'
    : pathname === url || pathname.startsWith(`${url}/`);

type BottomNavProps = {
  user: Omit<Me, 'id'>;
};

export const BottomNav = ({ user }: BottomNavProps) => {
  const { pathname } = useLocation();
  const [isMoreItemsOpen, setIsMoreItemsOpen] = useState(false);

  const toggleMoreItems = () => setIsMoreItemsOpen((prev) => !prev);

  const myClubItem: NavItem | undefined = user.teamId
    ? { title: 'Meu clube', url: `/clubs/${user.teamId}`, icon: ShieldIcon }
    : undefined;

  const navItems = myClubItem
    ? [
        ...mainNavItems.slice(0, MY_CLUB_INDEX),
        myClubItem,
        ...mainNavItems.slice(MY_CLUB_INDEX),
      ]
    : mainNavItems;

  const primaryItems = navItems.slice(0, PRIMARY_ITEM_COUNT);
  const overflowMainItems = navItems.slice(PRIMARY_ITEM_COUNT);
  const overflowAdminItems = adminNavItems.filter((item) =>
    item.roles.includes(user.role),
  );
  const hasOverflow =
    overflowMainItems.length > 0 || overflowAdminItems.length > 0;

  const isPrimaryActive = primaryItems.some((item) =>
    isRouteActive(pathname, item.url),
  );
  const isMoreActive = isMoreItemsOpen || (hasOverflow && !isPrimaryActive);

  return (
    <>
      <nav
        aria-label={'Navegação principal'}
        className={
          'fixed inset-x-0 bottom-0 z-40 rounded-t-3xl bg-(--p-ink-950) px-3.5 pt-3 pb-[max(env(safe-area-inset-bottom),0.75rem)]'
        }
      >
        <div className={'flex h-11 items-center justify-between'}>
          {primaryItems.map((item) => {
            const isActive =
              !isMoreItemsOpen && isRouteActive(pathname, item.url);

            return (
              <Link
                key={item.title}
                to={item.url}
                aria-label={item.title}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'flex h-10 shrink-0 items-center justify-center rounded-md transition-[background-color,color,transform] active:scale-95',
                  isActive
                    ? 'gap-2 bg-accent pr-4.5 pl-3.5 text-accent-foreground'
                    : 'w-10 text-(--p-mist-300)',
                )}
              >
                <item.icon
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
                    {item.title}
                  </span>
                )}
              </Link>
            );
          })}

          {hasOverflow && (
            <MoreItemsNavItem
              isActive={isMoreActive}
              toggleMoreItems={toggleMoreItems}
            />
          )}
        </div>
      </nav>

      <MoreItemsSheet
        isMoreItemsOpen={isMoreItemsOpen}
        toggleMoreItems={toggleMoreItems}
        overflowMainItems={overflowMainItems}
        overflowAdminItems={overflowAdminItems}
      />
    </>
  );
};
