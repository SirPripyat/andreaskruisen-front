import { CoinsIcon } from 'lucide-react';
import { Skeleton } from '@/components';
import { formatNumber } from '@/lib';

type CoinsPillProps = {
  isPending: boolean;
  coins?: number;
};

export const CoinsPill = ({ isPending, coins }: CoinsPillProps) => {
  if (isPending) return <Skeleton className={'h-7 w-20 rounded-full'} />;

  if (coins === undefined) return null;

  return (
    <span
      className={
        'inline-flex h-7 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3 font-mono font-semibold text-xs'
      }
    >
      <CoinsIcon aria-hidden={true} className={'size-3.5 text-value'} />
      <span className={'tabular-nums'}>{formatNumber(coins)}</span>
    </span>
  );
};
