import { cn, formatNumber, pluralize } from '@/lib';
import { HeroStat } from '../hero-stat';

type ClosedTradeSummaryProps = {
  tradeCount: number;
  coins: number | undefined;
  openProposals: number;
};

export const ClosedTradeSummary = ({
  tradeCount,
  coins,
  openProposals,
}: ClosedTradeSummaryProps) => (
  <div className={'flex flex-wrap items-end gap-x-10 gap-y-4'}>
    <div className={'flex flex-col gap-2'}>
      <span className={'text-[13px] text-muted-foreground'}>
        {'Trocas na temporada'}
      </span>
      <span className={'flex items-baseline gap-2.5'}>
        <span
          className={cn(
            'font-black font-display text-8xl leading-[0.8] tabular-nums',
            tradeCount === 0 ? 'text-border-strong' : 'text-foreground',
          )}
        >
          {formatNumber(tradeCount)}
        </span>
        <span
          className={
            'font-display font-extrabold text-[28px] text-muted-foreground uppercase leading-none'
          }
        >
          {pluralize(tradeCount, 'troca', 'trocas')}
        </span>
      </span>
    </div>
    <dl className={'flex gap-7 pb-1 tabular-nums'}>
      <HeroStat
        label={'saldo do seu time'}
        value={coins === undefined ? '—' : formatNumber(coins)}
        className={'text-value'}
      />
      <HeroStat
        label={'propostas abertas'}
        value={formatNumber(openProposals)}
      />
    </dl>
  </div>
);
