import { Skeleton } from '@/components/ui';
import type { NegotiationWindow } from '@/features/admin/negotiation-window';
import type { DirectedNegotiation } from '@/features/season/transfers';
import type { MarketSummary } from '@/shared/features/transfers';
import type { MarketInsights } from '../../utils';
import { MarketAwaitingPanel } from '../market-awaiting-panel';
import { MarketClosedHero } from '../market-closed-hero';
import { MarketWindowPanel } from '../market-window-panel';

type MarketHeroProps = {
  isPending: boolean;
  openWindow: NegotiationWindow | null;
  summary: MarketSummary;
  insights: MarketInsights;
  awaiting: DirectedNegotiation[];
  coins: number | undefined;
  onSeeNegotiations: () => void;
};

export const MarketHero = ({
  isPending,
  openWindow,
  summary,
  insights,
  awaiting,
  coins,
  onSeeNegotiations,
}: MarketHeroProps) => {
  if (isPending) return <Skeleton className={'h-90 w-full rounded-2xl'} />;

  if (!openWindow) {
    return (
      <MarketClosedHero
        tradeCount={summary.tradeCount}
        coins={coins}
        openProposals={summary.pendingReceived + summary.pendingSent}
      />
    );
  }

  return (
    <section
      aria-label={'Janela de transferências'}
      className={'flex flex-wrap overflow-hidden rounded-2xl'}
    >
      <MarketWindowPanel
        openWindow={openWindow}
        summary={summary}
        insights={insights}
        coins={coins}
        onSeeNegotiations={onSeeNegotiations}
      />
      <MarketAwaitingPanel
        awaiting={awaiting}
        pendingSent={summary.pendingSent}
      />
    </section>
  );
};
