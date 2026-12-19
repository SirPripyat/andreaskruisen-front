import { CoinsIcon, TicketPercentIcon } from 'lucide-react';
import { Skeleton } from '@/components/ui';
import type { NegotiationWindowStatus } from '@/features/admin/negotiation-window';
import { cn, formatNumber, pluralize } from '@/lib';

type DashboardStatusPillsProps = {
  windowStatus?: NegotiationWindowStatus;
  isWindowStatusPending: boolean;
  coins?: number | null;
  couponBalance?: number | null;
  className?: string;
};

const PILL_CLASS =
  'inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3 text-xs md:h-10 md:gap-2 md:px-3.5 md:text-[13px]';

const describeWindow = (status?: NegotiationWindowStatus) => {
  if (!status?.open) return 'Janela fechada';

  return `Janela #${status.open.sequence} aberta · ${
    status.open.feeEnabled ? 'Com taxa' : 'Sem taxa'
  }`;
};

export const DashboardStatusPills = ({
  windowStatus,
  isWindowStatusPending,
  coins,
  couponBalance,
  className,
}: DashboardStatusPillsProps) => {
  const isOpen = Boolean(windowStatus?.open);

  return (
    <div className={cn('flex flex-wrap items-center gap-2', className)}>
      {isWindowStatusPending ? (
        <Skeleton className={'h-8 w-40 rounded-full md:h-10'} />
      ) : (
        <span
          title={
            isOpen
              ? undefined
              : 'Peça pro admin abrir a janela pra criar transferências ou negociações.'
          }
          className={cn(
            PILL_CLASS,
            'font-semibold',
            isOpen
              ? 'bg-success-surface text-success'
              : 'bg-critical-surface text-critical',
          )}
        >
          <span
            className={cn(
              'size-2 rounded-full',
              isOpen ? 'bg-success' : 'bg-critical',
            )}
          />
          {describeWindow(windowStatus)}
        </span>
      )}

      {coins !== null && coins !== undefined && (
        <span className={cn(PILL_CLASS, 'border bg-surface')}>
          <CoinsIcon className={'size-3.5 text-value md:size-4'} />
          <b className={'tabular-nums'}>{formatNumber(coins)}</b>
          <span className={'text-muted-foreground'}>{'coins'}</span>
        </span>
      )}

      {couponBalance !== null &&
        couponBalance !== undefined &&
        couponBalance > 0 && (
          <span className={cn(PILL_CLASS, 'border bg-surface')}>
            <TicketPercentIcon
              className={'size-3.5 text-muted-foreground md:size-4'}
            />
            <b className={'tabular-nums'}>{couponBalance}</b>
            <span className={'text-muted-foreground'}>
              {pluralize(couponBalance, 'cupom', 'cupons')}
            </span>
          </span>
        )}
    </div>
  );
};
