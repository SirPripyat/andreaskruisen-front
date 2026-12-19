import { ClosedWindowHint } from './closed-window-hint';
import { ClosedWindowPanel } from './closed-window-panel';

type MarketClosedHeroProps = {
  tradeCount: number;
  coins: number | undefined;
  openProposals: number;
};

export const MarketClosedHero = ({
  tradeCount,
  coins,
  openProposals,
}: MarketClosedHeroProps) => (
  <section
    aria-label={'Janela de transferências'}
    className={'flex flex-wrap overflow-hidden rounded-2xl'}
  >
    <ClosedWindowPanel
      tradeCount={tradeCount}
      coins={coins}
      openProposals={openProposals}
    />
    <ClosedWindowHint />
  </section>
);
