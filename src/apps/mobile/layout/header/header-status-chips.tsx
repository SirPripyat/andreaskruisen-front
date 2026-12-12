import { CoinsIcon } from 'lucide-react';
import { Skeleton } from '@/components/ui';
import { useNegotiationWindowStatus } from '@/features/admin/negotiation-window';
import { useSelectedSeason } from '@/features/admin/seasons';
import { useClub } from '@/features/season/clubs';
import { cn, formatNumber } from '@/lib';
import { useUserStore } from '@/stores';

const CHIP_CLASS =
  'inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3 font-semibold text-[13px]';

export const HeaderStatusChips = () => {
  const { user } = useUserStore();
  const { selectedSeason } = useSelectedSeason();
  const { data: windowStatus, isPending: isWindowPending } =
    useNegotiationWindowStatus(Boolean(selectedSeason));
  const { data: club } = useClub(user?.teamId ?? undefined);

  const openWindow = windowStatus?.open;
  const coins = club?.coins;
  const hasCoins = coins !== null && coins !== undefined;

  if (!selectedSeason && !hasCoins) return null;

  return (
    <div
      className={
        '-mx-5 flex gap-2 overflow-x-auto px-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
      }
    >
      {selectedSeason &&
        (isWindowPending ? (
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
        ))}

      {hasCoins && (
        <span className={cn(CHIP_CLASS, 'border bg-card font-mono')}>
          <CoinsIcon aria-hidden={true} className={'size-3.5 text-value'} />
          <span className={'tabular-nums'}>{formatNumber(coins)}</span>
        </span>
      )}
    </div>
  );
};
