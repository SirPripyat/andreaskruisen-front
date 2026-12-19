import { type UIEvent, useState } from 'react';
import { SidebarInset, SidebarProvider } from '@/components';
import { useSidebarStore, useUserStore } from '@/stores';
import { DesktopWrapper } from './desktop-wrapper';
import { AppSidebar } from './sidebar';

const COMPACT_SCROLL_THRESHOLD = 8;

export const AppLayout = () => {
  const { user } = useUserStore();
  const { open, setOpen } = useSidebarStore();
  const [isScrolled, setIsScrolled] = useState(false);

  if (!user) return null;

  const handleScroll = (event: UIEvent<HTMLDivElement>) =>
    setIsScrolled(event.currentTarget.scrollTop > COMPACT_SCROLL_THRESHOLD);

  return (
    <SidebarProvider open={open} onOpenChange={setOpen} className={'h-svh'}>
      <AppSidebar user={user} />
      <SidebarInset
        className={
          'min-h-0 overflow-hidden bg-card md:peer-data-[variant=inset]:rounded-[20px] md:peer-data-[variant=inset]:border'
        }
      >
        <DesktopWrapper handleScroll={handleScroll} isScrolled={isScrolled} />
      </SidebarInset>
    </SidebarProvider>
  );
};
