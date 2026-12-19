import { formatNumber, pluralize } from '@/lib';
import type { MarketSummary } from '@/shared/features/transfers';
import { HeroStat } from '../hero-stat';

type WindowTradeSummaryProps = {
  summary: MarketSummary;
};

export const WindowTradeSummary = ({ summary }: WindowTradeSummaryProps) => (
  <div className={'flex flex-wrap items-end gap-x-10 gap-y-4'}>
    <div className={'flex flex-col gap-2'}>
      <span className={'text-[13px] text-muted-foreground'}>
        {'Trocas nesta janela'}
      </span>
      <span className={'flex items-baseline gap-2.5'}>
        <span
          className={
            'font-black font-display text-8xl text-accent leading-[0.8] tabular-nums'
          }
        >
          {formatNumber(summary.tradeCount)}
        </span>
        <span
          className={
            'font-display font-extrabold text-[28px] text-muted-foreground uppercase leading-none'
          }
        >
          {pluralize(summary.tradeCount, 'troca', 'trocas')}
        </span>
      </span>
    </div>
    <dl className={'flex gap-7 pb-1 tabular-nums'}>
      <HeroStat
        label={'coins movimentados'}
        value={formatNumber(summary.tradeVolume)}
        className={'text-value'}
      />
      <HeroStat
        label={'p/ você'}
        value={formatNumber(summary.pendingReceived)}
        className={'text-warning'}
      />
      <HeroStat
        label={'enviadas'}
        value={formatNumber(summary.pendingSent)}
        className={'text-info'}
      />
    </dl>
  </div>
);
