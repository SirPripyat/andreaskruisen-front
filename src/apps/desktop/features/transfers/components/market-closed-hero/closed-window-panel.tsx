import { ClosedTradeSummary } from './closed-trade-summary';
import { ClosedWindowHeader } from './closed-window-header';

type ClosedWindowPanelProps = {
  tradeCount: number;
  coins: number | undefined;
  openProposals: number;
};

export const ClosedWindowPanel = ({
  tradeCount,
  coins,
  openProposals,
}: ClosedWindowPanelProps) => (
  <div
    className={
      'flex min-w-0 flex-[2_1_560px] flex-col gap-5.5 rounded-l-2xl border border-foreground/10 p-8'
    }
  >
    <ClosedWindowHeader />
    <ClosedTradeSummary
      tradeCount={tradeCount}
      coins={coins}
      openProposals={openProposals}
    />
  </div>
);
