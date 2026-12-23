import { Label, Switch } from '@/components/ui';
import type { TransferQuote } from '@/features/season/transfers';
import { cn, formatNumber, getErrorMessage } from '@/lib';

type CpuCostSummaryProps = {
  quote: TransferQuote | undefined;
  isQuotePending: boolean;
  quoteError: Error | null;
  // Saldo/cupons antes de ter cotação (vêm do /me/coins).
  balance: number | undefined;
  couponBalance: number;
  useCoupon: boolean;
  onUseCouponChange: (checked: boolean) => void;
};

// Rodapé do modo CPU: custo da troca, saldo antes → depois e o cupom de
// isenção.
export const CpuCostSummary = ({
  quote,
  isQuotePending,
  quoteError,
  balance,
  couponBalance,
  useCoupon,
  onUseCouponChange,
}: CpuCostSummaryProps) => {
  const currentBalance = quote?.balance ?? balance;
  const coupons = quote?.couponBalance ?? couponBalance;
  const isShort = quote?.sufficientBalance === false;
  const balanceAfter =
    currentBalance !== undefined && quote
      ? currentBalance - quote.cost
      : undefined;

  return (
    <div className={'flex min-w-0 flex-col gap-2'}>
      <div className={'flex items-baseline gap-2.5'}>
        <span
          className={
            'font-mono text-[11px] text-muted-foreground uppercase tracking-[0.08em]'
          }
        >
          {'Custo'}
        </span>
        <span
          className={cn(
            'font-display font-extrabold text-2xl tabular-nums leading-none',
            isShort
              ? 'text-critical'
              : useCoupon
                ? 'text-success'
                : 'text-value',
          )}
        >
          {quote && !isQuotePending
            ? `${formatNumber(quote.cost)} moedas`
            : isQuotePending
              ? '…'
              : '—'}
        </span>
        {currentBalance !== undefined && (
          <span className={'font-mono text-muted-foreground text-xs'}>
            {`saldo ${formatNumber(currentBalance)}`}
            {balanceAfter !== undefined && (
              <>
                {' → '}
                <span
                  className={cn(
                    'text-foreground',
                    balanceAfter < 0 && 'text-critical',
                  )}
                >
                  {formatNumber(balanceAfter)}
                </span>
              </>
            )}
          </span>
        )}
      </div>

      {quoteError && !isQuotePending ? (
        <p role={'alert'} className={'text-critical text-xs'}>
          {getErrorMessage(quoteError, 'Não foi possível calcular o custo.')}
        </p>
      ) : (
        <div className={'flex items-center gap-2.5'}>
          <Switch
            id={'negotiate-use-coupon'}
            checked={useCoupon}
            onCheckedChange={onUseCouponChange}
            disabled={coupons === 0 && !useCoupon}
          />
          <Label
            htmlFor={'negotiate-use-coupon'}
            className={'gap-2 font-normal text-[13px]'}
          >
            {'Usar cupom de isenção'}
            <span className={'font-mono text-muted-foreground text-xs'}>
              {`${coupons} ${coupons === 1 ? 'disponível' : 'disponíveis'}`}
            </span>
          </Label>
        </div>
      )}
    </div>
  );
};
