import type { UIEvent } from 'react';
import { Outlet } from 'react-router';
import { SidebarInset } from '@/components';
import { DesktopHeader } from './header';

type DesktopWrapperProps = {
  handleScroll: (event: UIEvent<HTMLDivElement, globalThis.UIEvent>) => void;
  isScrolled: boolean;
};

export const DesktopWrapper = ({
  handleScroll,
  isScrolled,
}: DesktopWrapperProps) => {
  return (
    <SidebarInset
      className={
        'min-h-0 overflow-hidden bg-card md:peer-data-[variant=inset]:rounded-[20px] md:peer-data-[variant=inset]:border'
      }
    >
      <div
        data-scroll-container
        onScroll={handleScroll}
        className={
          'min-h-0 flex-1 overflow-y-auto px-4 pb-12 [overflow-anchor:none]'
        }
      >
        <DesktopHeader isScrolled={isScrolled} />
        <div className={'mx-auto flex w-full max-w-400 flex-1 flex-col gap-6'}>
          <Outlet />
        </div>
      </div>
    </SidebarInset>
  );
};
