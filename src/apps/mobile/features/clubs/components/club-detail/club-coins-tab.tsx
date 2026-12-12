import { CoinsIcon, TicketPercentIcon } from 'lucide-react';
import { useState } from 'react';
import { SectionTitle } from '@/apps/mobile/components';
import { FilterChips } from '@/components';
import { Skeleton } from '@/components/ui';
import type {
  CoinTransactionType,
  SquadCoinTransaction,
} from '@/features/season/squads';
import {
  COIN_TRANSACTION_ICONS,
  COIN_TRANSACTION_LABELS,
  getCoinTransactionContext,
} from '@/features/season/team-detail';
import { cn, formatDate, formatNumber, formatTime } from '@/lib';
import {
  BAND_CLASSES,
  CARD_CLASSES,
  LABEL_CLASSES,
} from './club-detail-constants';

type CoinFilter = 'all' | 'in' | 'out';

const FILTER_OPTIONS: { value: CoinFilter; label: string }[] = [
  { value: 'all', label: 'Tudo' },
  { value: 'in', label: 'Entradas' },
  { value: 'out', label: 'Saídas' },
];

const TYPE_TILE_CLASSES: Record<CoinTransactionType, string> = {
  WIN: 'bg-success-surface text-success',
  DRAW: 'bg-warning-surface text-warning',
  LOSS: 'bg-accent-surface text-accent',
  PRIZE_PHASE: 'bg-warning-surface text-value',
  RANKING: 'bg-warning-surface text-value',
  CHAMPION: 'bg-warning-surface text-value',
  RUNNER_UP: 'bg-warning-surface text-value',
  TRANSFER: 'bg-info-surface text-info',
  TRANSFER_FEE: 'bg-info-surface text-info',
  INITIAL: 'bg-muted text-muted-foreground',
  ADJUSTMENT: 'bg-muted text-muted-foreground',
};

const formatSigned = (amount: number) =>
  `${amount >= 0 ? '+' : '−'}${formatNumber(Math.abs(amount))}`;

const getDayLabel = (date: string) =>
  new Date(date).toDateString() === new Date().toDateString()
    ? 'Hoje'
    : formatDate(date);

const groupByDay = (transactions: SquadCoinTransaction[]) =>
  transactions.reduce<
    { day: string; net: number; transactions: SquadCoinTransaction[] }[]
  >((groups, transaction) => {
    const day = getDayLabel(transaction.createdAt);
    const group = groups.find((item) => item.day === day);
    if (group) {
      group.transactions.push(transaction);
      group.net += transaction.amount;
    } else
      groups.push({
        day,
        net: transaction.amount,
        transactions: [transaction],
      });
    return groups;
  }, []);

const sumAmounts = (transactions: SquadCoinTransaction[]) =>
  transactions.reduce((sum, transaction) => sum + transaction.amount, 0);

type ClubCoinsTabProps = {
  balance: number | null;
  couponBalance: number | null;
  transactions: SquadCoinTransaction[];
  isPending: boolean;
};

export const ClubCoinsTab = ({
  balance,
  couponBalance,
  transactions,
  isPending,
}: ClubCoinsTabProps) => {
  const [filter, setFilter] = useState<CoinFilter>('all');

  if (isPending)
    return (
      <div className={'flex flex-col gap-2.5'}>
        <Skeleton className={'h-36 w-full rounded-2xl'} />
        <Skeleton className={'h-64 w-full rounded-2xl'} />
      </div>
    );

  const sorted = [...transactions].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
  const incoming = sorted.filter((transaction) => transaction.amount > 0);
  const outgoing = sorted.filter((transaction) => transaction.amount < 0);
  const visible =
    filter === 'in' ? incoming : filter === 'out' ? outgoing : sorted;

  return (
    <div className={'flex flex-col gap-6'}>
      <article className={CARD_CLASSES}>
        <div className={'flex items-center justify-between gap-3 px-3.5 py-4'}>
          <div className={'flex flex-col gap-1.5'}>
            <span className={LABEL_CLASSES}>{'Saldo atual'}</span>
            <span
              className={
                'font-display font-extrabold text-[44px] text-value leading-none tabular-nums'
              }
            >
              {balance === null ? '—' : formatNumber(balance)}
            </span>
          </div>
          <span
            className={
              'grid size-12 shrink-0 place-items-center rounded-xl bg-warning-surface text-value'
            }
          >
            <CoinsIcon className={'size-6'} />
          </span>
        </div>

        <div
          className={
            'grid grid-cols-2 gap-2.5 border-t bg-background/60 px-3.5 py-2.5'
          }
        >
          <div className={'flex flex-col gap-0.75'}>
            <span className={LABEL_CLASSES}>{'Entradas'}</span>
            <span
              className={
                'font-mono font-semibold text-sm text-success tabular-nums'
              }
            >
              {formatSigned(sumAmounts(incoming))}
            </span>
          </div>
          <div className={'flex flex-col gap-0.75'}>
            <span className={LABEL_CLASSES}>{'Saídas'}</span>
            <span
              className={
                'font-mono font-semibold text-accent text-sm tabular-nums'
              }
            >
              {formatSigned(sumAmounts(outgoing))}
            </span>
          </div>
        </div>

        {!!couponBalance && (
          <div className={BAND_CLASSES}>
            <span
              className={
                'inline-flex items-center gap-1.5 font-mono text-muted-foreground text-xs'
              }
            >
              <TicketPercentIcon className={'size-3.5'} />
              {couponBalance === 1
                ? '1 cupom de isenção de taxa'
                : `${couponBalance} cupons de isenção de taxa`}
            </span>
          </div>
        )}
      </article>

      {sorted.length === 0 ? (
        <p className={'text-center text-muted-foreground text-sm'}>
          {'Nenhuma movimentação de coins registrada nesta temporada.'}
        </p>
      ) : (
        <>
          <FilterChips
            size={'sm'}
            ariaLabel={'Filtrar movimentações'}
            value={filter}
            onChange={setFilter}
            options={FILTER_OPTIONS}
          />

          {visible.length === 0 && (
            <p className={'text-center text-muted-foreground text-sm'}>
              {'Nenhuma movimentação neste filtro.'}
            </p>
          )}

          {groupByDay(visible).map((group) => (
            <section key={group.day} className={'flex flex-col gap-2.5'}>
              <SectionTitle
                title={group.day}
                count={
                  <span
                    className={group.net >= 0 ? 'text-success' : 'text-accent'}
                  >
                    {formatSigned(group.net)}
                  </span>
                }
              />
              <ul className={CARD_CLASSES}>
                {group.transactions.map((transaction) => {
                  const Icon = COIN_TRANSACTION_ICONS[transaction.type];
                  const context = getCoinTransactionContext(transaction);

                  return (
                    <li
                      key={transaction.id}
                      className={
                        'flex items-center gap-2.5 border-b px-3.5 py-2.5 last:border-b-0'
                      }
                    >
                      <span
                        className={cn(
                          'grid size-8.5 shrink-0 place-items-center rounded-lg',
                          TYPE_TILE_CLASSES[transaction.type],
                        )}
                      >
                        <Icon className={'size-4'} />
                      </span>
                      <span className={'flex min-w-0 flex-1 flex-col gap-0.5'}>
                        <span
                          className={
                            'truncate font-semibold text-sm leading-tight'
                          }
                        >
                          {COIN_TRANSACTION_LABELS[transaction.type]}
                        </span>
                        {context && (
                          <span
                            className={
                              'truncate font-mono text-[11px] text-muted-foreground'
                            }
                          >
                            {context}
                          </span>
                        )}
                      </span>
                      <span
                        className={'flex shrink-0 flex-col items-end gap-0.5'}
                      >
                        <span
                          className={cn(
                            'font-display font-extrabold text-xl leading-none tabular-nums',
                            transaction.amount >= 0
                              ? 'text-success'
                              : 'text-accent',
                          )}
                        >
                          {formatSigned(transaction.amount)}
                        </span>
                        <span
                          className={
                            'font-mono text-[10px] text-muted-foreground'
                          }
                        >
                          {formatTime(transaction.createdAt)}
                        </span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </>
      )}
    </div>
  );
};
