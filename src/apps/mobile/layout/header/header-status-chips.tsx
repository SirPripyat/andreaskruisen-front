import { CoinsIcon } from 'lucide-react';
import { Skeleton } from '@/components/ui';
import { cn, formatNumber } from '@/lib';
import { useHeaderStatus } from '@/shared/layout';

const CHIP_CLASS =
  'inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3 font-semibold text-[13px]';

export const HeaderStatusChips = () => {
  const { hasSeason, isWindowPending, openWindow, isCoinsPending, coins } =
    useHeaderStatus();

  if (!hasSeason) return null;

  return (
    <div
      className={
        '-mx-5 flex gap-2 overflow-x-auto px-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
      }
    >
      {isWindowPending ? (
        <Skeleton className={'h-8 w-32 shrink-0 rounded-full'} />
      ) : (
        <span
          className={cn(
            CHIP_CLASS,
            openWindow
              ? 'bg-success-surface text-success'
              : 'bg-critical-surface text-critical',
          )}
        >
          <span
            aria-hidden={true}
            className={cn(
              'size-1.75 rounded-full',
              openWindow ? 'bg-success' : 'bg-critical',
            )}
          />
          {openWindow
            ? `Janela #${openWindow.sequence} aberta${openWindow.feeEnabled ? '' : ' · Sem taxa'}`
            : 'Janela fechada'}
        </span>
      )}

      {isCoinsPending && (
        <Skeleton className={'h-8 w-20 shrink-0 rounded-full'} />
      )}

      {coins !== undefined && (
        <span className={cn(CHIP_CLASS, 'border bg-card font-mono')}>
          <CoinsIcon aria-hidden={true} className={'size-3.5 text-value'} />
          <span className={'tabular-nums'}>{formatNumber(coins)}</span>
        </span>
      )}
    </div>
  );
};
