import { useHeaderStatus } from '@/shared/layout';
import { CoinsPill } from './coins-pill';
import { WindowStatusPill } from './window-status-pill';

export const HeaderStatusChips = () => {
  const { hasSeason, isWindowPending, openWindow, isCoinsPending, coins } =
    useHeaderStatus();

  if (!hasSeason) return null;

  return (
    <div className={'flex items-center gap-2'}>
      <span
        aria-hidden={true}
        className={'mr-2 h-4.5 w-px shrink-0 bg-border'}
      />

      <WindowStatusPill isPending={isWindowPending} openWindow={openWindow} />

      <CoinsPill isPending={isCoinsPending} coins={coins} />
    </div>
  );
};
