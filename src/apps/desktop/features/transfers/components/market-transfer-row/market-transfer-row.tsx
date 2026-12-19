import type { Transfer } from '@/features/season/transfers';
import { TransferCost } from './transfer-cost';
import { TransferMoves } from './transfer-moves';
import { TransferOrigin } from './transfer-origin';

type MarketTransferRowProps = {
  transfer: Transfer;
};

export const MarketTransferRow = ({ transfer }: MarketTransferRowProps) => (
  <article
    className={
      'flex flex-wrap items-stretch overflow-hidden rounded-2xl border bg-card transition-colors hover:border-border-strong'
    }
  >
    <TransferOrigin transfer={transfer} />
    <TransferMoves transfer={transfer} />
    <TransferCost transfer={transfer} />
  </article>
);
