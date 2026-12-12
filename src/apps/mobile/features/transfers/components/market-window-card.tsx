import { ChevronRightIcon, TicketPercentIcon } from 'lucide-react';
import { Skeleton } from '@/components/ui';
import type { NegotiationWindowStatus } from '@/features/admin/negotiation-window';
import { cn, formatNumber, formatShortDate } from '@/lib';
import { useMarketSummary } from '../hooks';

type MarketWindowCardProps = {
  windowStatus?: NegotiationWindowStatus;
  isPending: boolean;
  onRespond: () => void;
};

type SummaryStatProps = {
  label: string;
  value: number;
  className: string;
};

const SummaryStat = ({ label, value, className }: SummaryStatProps) => (
  <div className={'flex flex-col-reverse gap-0.5'}>
    <dt className={'text-muted-foreground text-xs'}>{label}</dt>
    <dd className={cn('font-bold text-[22px] leading-none', className)}>
      {formatNumber(value)}
    </dd>
  </div>
);

// Resumo do mercado no mesmo molde dos cards do dashboard: status da janela
// no topo, número em destaque e rodapé com a ação.
export const MarketWindowCard = ({
  windowStatus,
  isPending,
  onRespond,
}: MarketWindowCardProps) => {
  const { tradeCount, tradeVolume, pendingReceived, pendingSent } =
    useMarketSummary();

  if (isPending) return <Skeleton className={'h-52 w-full rounded-2xl'} />;

  const open = windowStatus?.open;

  return (
    <section className={'flex flex-col gap-4 rounded-2xl border bg-card p-5'}>
      <div className={'flex items-center justify-between gap-2'}>
        <h2 className={cn('font-semibold text-sm', !open && 'text-critical')}>
          {open ? `Janela #${open.sequence}` : 'Janela fechada'}
        </h2>

        {open && (
          <span
            className={cn(
              'inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 font-semibold text-xs',
              open.feeEnabled
                ? 'bg-value/12 text-value'
                : 'bg-muted text-muted-foreground',
            )}
          >
            <TicketPercentIcon aria-hidden={true} className={'size-3'} />
            {open.feeEnabled ? 'Com taxa' : 'Sem taxa'}
          </span>
        )}
      </div>

      <div className={'flex items-end justify-between gap-4'}>
        <div className={'flex min-w-0 flex-col gap-2'}>
          <span
            className={
              'font-black font-display text-[72px] leading-[0.8] tabular-nums'
            }
          >
            {formatNumber(tradeCount)}
            <span className={'ml-1.5 text-2xl text-muted-foreground'}>
              {tradeCount === 1 ? 'troca' : 'trocas'}
            </span>
          </span>
          <span className={'truncate text-muted-foreground text-xs'}>
            {`${formatNumber(tradeVolume)} coins movimentados`}
          </span>
        </div>

        <dl className={'flex shrink-0 gap-4.5 pb-0.5 tabular-nums'}>
          <SummaryStat
            label={'p/ você'}
            value={pendingReceived}
            className={'text-warning'}
          />
          <SummaryStat
            label={'enviadas'}
            value={pendingSent}
            className={'text-info'}
          />
        </dl>
      </div>

      <div
        className={
          'flex min-h-8 items-center justify-between gap-2 border-t pt-3.5'
        }
      >
        <span
          className={cn(
            'truncate text-xs',
            open ? 'text-muted-foreground' : 'text-critical',
          )}
        >
          {open
            ? `Aberta desde ${formatShortDate(open.openedAt)} · por ${open.openedBy.name}`
            : 'Trocas bloqueadas até o admin abrir'}
        </span>

        {pendingReceived > 0 && (
          <button
            type={'button'}
            onClick={onRespond}
            className={
              'inline-flex min-h-11 shrink-0 items-center gap-1 font-semibold text-[13px] text-accent active:opacity-70'
            }
          >
            {'Responder'}
            <ChevronRightIcon aria-hidden={true} className={'size-3.5'} />
          </button>
        )}
      </div>
    </section>
  );
};
