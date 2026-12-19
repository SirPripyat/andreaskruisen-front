import type { MarketInsights } from '../../utils';
import { BiggestTransferStat } from './biggest-transfer-stat';
import { MostActiveTeamStat } from './most-active-team-stat';
import { TeamCoinsStat } from './team-coins-stat';
import { WindowBalanceStat } from './window-balance-stat';

type MarketStatsStripProps = {
  insights: MarketInsights;
  coins: number | undefined;
};

export const MarketStatsStrip = ({
  insights,
  coins,
}: MarketStatsStripProps) => (
  <section
    aria-label={'Resumo do mercado'}
    className={
      'grid grid-cols-2 gap-px overflow-hidden rounded-2xl border bg-border min-[1100px]:grid-cols-4'
    }
  >
    <TeamCoinsStat coins={coins} />
    <BiggestTransferStat biggest={insights.biggest} />
    <MostActiveTeamStat mostActive={insights.mostActive} />
    <WindowBalanceStat balance={insights.myBalance} />
  </section>
);
