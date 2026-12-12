import { useRef } from 'react';
import { Outlet } from 'react-router';
import { PageHeaderContext } from '@/components';
import { useUserStore } from '@/stores';
import { BottomNav } from './bottom-nav';
import { MobileHeader } from './header';

const PAGE_HEADER_CONTEXT = { hideTitle: true };

export const AppLayout = () => {
  const { user } = useUserStore();
  const scrollRef = useRef<HTMLDivElement>(null);

  if (!user) return null;

  return (
    <div className={'flex h-svh flex-col bg-card'}>
      <div
        ref={scrollRef}
        className={
          'min-h-0 flex-1 overflow-y-auto pb-[calc(env(safe-area-inset-bottom)+6rem)]'
        }
      >
        <MobileHeader user={user} scrollRef={scrollRef} />

        <div className={'flex flex-1 flex-col gap-6 px-4 pt-5'}>
          <PageHeaderContext value={PAGE_HEADER_CONTEXT}>
            <Outlet />
          </PageHeaderContext>
        </div>
      </div>

      <BottomNav user={user} />
    </div>
  );
};
