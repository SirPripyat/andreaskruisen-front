import type { NegotiationWindow } from '@/features/admin/negotiation-window';
import type { MarketSummary } from '@/shared/features/transfers';
import type { MarketInsights } from '../../utils';
import { WindowOriginSplit } from './window-origin-split';
import { WindowPanelFooter } from './window-panel-footer';
import { WindowPanelHeader } from './window-panel-header';
import { WindowTradeSummary } from './window-trade-summary';

type MarketWindowPanelProps = {
  openWindow: NegotiationWindow;
  summary: MarketSummary;
  insights: MarketInsights;
  coins: number | undefined;
  onSeeNegotiations: () => void;
};

export const MarketWindowPanel = ({
  openWindow,
  summary,
  insights,
  coins,
  onSeeNegotiations,
}: MarketWindowPanelProps) => (
  <div
    className={
      'flex min-w-0 flex-[2_1_560px] flex-col gap-6 rounded-l-2xl border border-foreground/10 p-8'
    }
  >
    <WindowPanelHeader openWindow={openWindow} />
    <WindowTradeSummary summary={summary} />
    {summary.tradeCount > 0 && (
      <WindowOriginSplit
        marketCount={insights.marketCount}
        negotiationCount={insights.negotiationCount}
      />
    )}
    <WindowPanelFooter coins={coins} onSeeNegotiations={onSeeNegotiations} />
  </div>
);
