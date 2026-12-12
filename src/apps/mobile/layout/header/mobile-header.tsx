import { type RefObject, useRef } from 'react';
import { useHeaderActionStore } from '@/apps/mobile/components';
import { UserMenu } from '@/apps/mobile/features/user-menu';
import type { Me } from '@/features/auth';
import { cn } from '@/lib';
import { HeaderActionButton } from './header-action-button';
import { HeaderBackButton } from './header-back-button';
import { HeaderStatusChips } from './header-status-chips';
import { useHeaderCollapse, useHeaderRoute } from './hooks';

const formatToday = () => {
  const today = new Date();
  const weekday = today
    .toLocaleDateString('pt-BR', { weekday: 'long' })
    .split('-')[0];
  const dayMonth = today
    .toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' })
    .replace(/\./g, '')
    .replace(' de ', ' ');

  return `${weekday} · ${dayMonth}`;
};

type MobileHeaderProps = {
  user: Omit<Me, 'id'>;
  scrollRef: RefObject<HTMLElement | null>;
};

export const MobileHeader = ({ user, scrollRef }: MobileHeaderProps) => {
  const barRef = useRef<HTMLElement>(null);

  const { title, isHome, isDetail, back } = useHeaderRoute();
  const { titleRef, isCollapsed } = useHeaderCollapse({ scrollRef, barRef });
  const action = useHeaderActionStore((s) => s.action);

  const isCompact = isDetail || isCollapsed;
  const firstName = user.name.trim().split(/\s+/)[0];
  const largeTitle = isHome ? `Olá, ${firstName}` : title;

  return (
    <>
      <header
        ref={barRef}
        className={cn(
          'sticky top-0 z-30 border-b pt-[env(safe-area-inset-top)] transition-[background-color,border-color] duration-200',
          isCompact
            ? 'border-border bg-card/85 backdrop-blur-xl'
            : 'border-transparent bg-card',
        )}
      >
        <div
          className={
            'grid h-16 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 px-5'
          }
        >
          <div className={'flex min-w-0'}>
            {isDetail && back ? (
              <HeaderBackButton back={back} />
            ) : (
              <UserMenu user={user} />
            )}
          </div>

          <span
            aria-hidden={!isCompact}
            className={cn(
              'max-w-[50vw] truncate font-semibold text-[17px] transition-opacity duration-200',
              isCompact ? 'opacity-100' : 'opacity-0',
            )}
          >
            {title}
          </span>

          <div className={'-mr-1.5 flex items-center justify-end gap-3'}>
            {action && isCompact && (
              <HeaderActionButton action={action} variant={'compact'} />
            )}
          </div>
        </div>
      </header>

      {!isDetail && (
        <div className={'flex flex-col gap-4 px-5 pt-3'}>
          <div className={'flex items-end justify-between gap-3'}>
            <div className={'flex min-w-0 flex-col gap-0.5'}>
              {isHome && (
                <span
                  className={
                    'font-medium font-mono text-[11px] text-muted-foreground uppercase tracking-[0.08em]'
                  }
                >
                  {formatToday()}
                </span>
              )}
              <h1
                ref={titleRef}
                className={
                  'font-display font-extrabold text-[2.75rem] uppercase leading-none text-balance'
                }
              >
                {largeTitle}
              </h1>
            </div>

            {action && <HeaderActionButton action={action} variant={'large'} />}
          </div>

          <HeaderStatusChips />
        </div>
      )}
    </>
  );
};
