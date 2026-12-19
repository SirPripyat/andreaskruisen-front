import { CoinsIcon, TicketPercentIcon } from 'lucide-react';
import { useState } from 'react';
import { FilterChips } from '@/components';
import { Button, Skeleton } from '@/components/ui';
import type {
  CoinTransactionType,
  SquadCoinTransaction,
} from '@/features/season/squads';
import {
  COIN_TRANSACTION_ICONS,
  COIN_TRANSACTION_LABELS,
  getCoinTransactionContext,
} from '@/features/season/team-detail';
import {
  cn,
  formatNumber,
  formatShortDate,
  formatSigned,
  pluralize,
} from '@/lib';
import {
  EMPTY_CLASS,
  KICKER_CLASS,
  TABLE_CELL_CLASS,
  TABLE_HEAD_CLASS,
} from './club-detail-constants';

type CoinFilter = 'all' | 'in' | 'out';

const PAGE_SIZE = 20;

const TYPE_TILE_CLASSES: Record<CoinTransactionType, string> = {
  WIN: 'bg-success-surface text-success',
  DRAW: 'bg-warning-surface text-warning',
  LOSS: 'bg-muted text-muted-foreground',
  PRIZE_PHASE: 'bg-info-surface text-info',
  RANKING: 'bg-info-surface text-info',
  CHAMPION: 'bg-warning-surface text-value',
  RUNNER_UP: 'bg-warning-surface text-value',
  TRANSFER: 'bg-accent-surface text-accent',
  TRANSFER_FEE: 'bg-accent-surface text-accent',
  INITIAL: 'bg-muted text-muted-foreground',
  ADJUSTMENT: 'bg-muted text-muted-foreground',
};

const getCouponLabel = (couponBalance: number | null) => {
  if (!couponBalance) return 'Sem cupons de isenção';
  if (couponBalance === 1) return '1 cupom de isenção disponível';
  return `${couponBalance} cupons de isenção disponíveis`;
};

const sumAmounts = (transactions: SquadCoinTransaction[]) =>
  transactions.reduce((sum, transaction) => sum + transaction.amount, 0);

// Saldo após cada lançamento: parte do saldo atual e desfaz os lançamentos
// mais recentes (a lista vem do mais novo pro mais antigo).
const withBalanceAfter = (
  transactions: SquadCoinTransaction[],
  balance: number,
) =>
  transactions.reduce<{ transaction: SquadCoinTransaction; after: number }[]>(
    (rows, transaction, index) => {
      const after =
        index === 0
          ? balance
          : rows[index - 1].after - transactions[index - 1].amount;
      rows.push({ transaction, after });
      return rows;
    },
    [],
  );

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
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  if (isPending)
    return (
      <div className={'flex flex-col gap-4'}>
        <Skeleton className={'h-36 w-full rounded-2xl'} />
        <Skeleton className={'h-96 w-full rounded-2xl'} />
      </div>
    );

  const sorted = [...transactions].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
  const rows = withBalanceAfter(sorted, balance ?? 0);
  const incoming = sorted.filter((transaction) => transaction.amount > 0);
  const outgoing = sorted.filter((transaction) => transaction.amount < 0);
  const filtered = rows.filter(({ transaction }) => {
    if (filter === 'in') return transaction.amount > 0;
    if (filter === 'out') return transaction.amount < 0;
    return true;
  });
  const visible = filtered.slice(0, visibleCount);

  const filterOptions = [
    { value: 'all' as const, label: 'Tudo', count: sorted.length },
    { value: 'in' as const, label: 'Entradas', count: incoming.length },
    { value: 'out' as const, label: 'Saídas', count: outgoing.length },
  ];

  const handleFilterChange = (value: CoinFilter) => {
    setFilter(value);
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <div className={'flex flex-col gap-6'}>
      <section
        aria-label={'Resumo do extrato'}
        className={'flex flex-wrap overflow-hidden rounded-2xl border'}
      >
        <div
          className={
            'flex flex-[2_1_320px] flex-col gap-2.5 border-r px-6 py-5.5'
          }
        >
          <span className={KICKER_CLASS}>{'Saldo atual'}</span>
          <span className={'flex items-center gap-3'}>
            <CoinsIcon className={'size-8 text-value'} />
            <span
              className={
                'font-black font-display text-[72px] text-value tabular-nums leading-[0.85]'
              }
            >
              {balance === null ? '—' : formatNumber(balance)}
            </span>
          </span>
          <span
            className={
              'inline-flex items-center gap-1.5 text-[13px] text-muted-foreground'
            }
          >
            <TicketPercentIcon className={'size-3.5'} />
            {getCouponLabel(couponBalance)}
          </span>
        </div>
        <div
          className={
            'flex flex-[1_1_200px] flex-col gap-2 border-r px-6 py-5.5'
          }
        >
          <span className={KICKER_CLASS}>{'Entradas'}</span>
          <span
            className={
              'font-display font-extrabold text-4xl text-success tabular-nums leading-none'
            }
          >
            {formatSigned(sumAmounts(incoming))}
          </span>
          <span className={'text-[13px] text-muted-foreground'}>
            {incoming.length}{' '}
            {pluralize(incoming.length, 'lançamento', 'lançamentos')}
          </span>
        </div>
        <div className={'flex flex-[1_1_200px] flex-col gap-2 px-6 py-5.5'}>
          <span className={KICKER_CLASS}>{'Saídas'}</span>
          <span
            className={
              'font-display font-extrabold text-4xl text-accent tabular-nums leading-none'
            }
          >
            {formatSigned(sumAmounts(outgoing))}
          </span>
          <span className={'text-[13px] text-muted-foreground'}>
            {outgoing.length}{' '}
            {pluralize(outgoing.length, 'lançamento', 'lançamentos')}
          </span>
        </div>
      </section>

      <FilterChips
        size={'lg'}
        wrap={true}
        ariaLabel={'Filtrar movimentações'}
        value={filter}
        onChange={handleFilterChange}
        options={filterOptions}
      />

      {visible.length === 0 ? (
        <p className={EMPTY_CLASS}>{'Nenhuma movimentação neste filtro.'}</p>
      ) : (
        <div className={'overflow-x-auto rounded-2xl border'}>
          <table
            className={'w-full min-w-[720px] border-separate border-spacing-0'}
          >
            <thead>
              <tr>
                <th scope={'col'} className={cn(TABLE_HEAD_CLASS, 'w-[11%]')}>
                  {'Data'}
                </th>
                <th scope={'col'} className={cn(TABLE_HEAD_CLASS, 'w-[51%]')}>
                  {'Movimentação'}
                </th>
                <th
                  scope={'col'}
                  className={cn(TABLE_HEAD_CLASS, 'w-[19%] text-right')}
                >
                  {'Valor'}
                </th>
                <th
                  scope={'col'}
                  className={cn(TABLE_HEAD_CLASS, 'w-[19%] text-right')}
                >
                  {'Saldo após'}
                </th>
              </tr>
            </thead>
            <tbody>
              {visible.map(({ transaction, after }) => {
                const Icon = COIN_TRANSACTION_ICONS[transaction.type];
                const context = getCoinTransactionContext(transaction);

                return (
                  <tr
                    key={transaction.id}
                    className={'group hover:bg-muted/40'}
                  >
                    <td
                      className={cn(
                        TABLE_CELL_CLASS,
                        'font-mono text-muted-foreground',
                      )}
                    >
                      {formatShortDate(transaction.createdAt)}
                    </td>
                    <td className={TABLE_CELL_CLASS}>
                      <span className={'flex items-center gap-3'}>
                        <span
                          className={cn(
                            'grid size-8 shrink-0 place-items-center rounded-[9px]',
                            TYPE_TILE_CLASSES[transaction.type],
                          )}
                        >
                          <Icon className={'size-4'} />
                        </span>
                        <span className={'flex min-w-0 flex-col gap-0.5'}>
                          <span className={'font-semibold text-sm'}>
                            {COIN_TRANSACTION_LABELS[transaction.type]}
                          </span>
                          {context && (
                            <span
                              className={
                                'truncate text-muted-foreground text-xs'
                              }
                            >
                              {context}
                            </span>
                          )}
                        </span>
                      </span>
                    </td>
                    <td
                      className={cn(
                        TABLE_CELL_CLASS,
                        'text-right font-mono font-semibold tabular-nums',
                        transaction.amount >= 0
                          ? 'text-success'
                          : 'text-accent',
                      )}
                    >
                      {formatSigned(transaction.amount)}
                    </td>
                    <td
                      className={cn(
                        TABLE_CELL_CLASS,
                        'text-right font-mono tabular-nums',
                      )}
                    >
                      {formatNumber(after)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {filtered.length > visible.length && (
        <div className={'flex flex-col items-center gap-2.5'}>
          <span className={'font-mono text-muted-foreground text-xs'}>
            Mostrando {visible.length} de {filtered.length}
          </span>
          <Button
            type={'button'}
            variant={'outline'}
            className={'h-11 rounded-full px-5'}
            onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
          >
            {'Carregar mais'}
          </Button>
        </div>
      )}
    </div>
  );
};
