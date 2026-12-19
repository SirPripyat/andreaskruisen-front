import { CoinsIcon } from 'lucide-react';
import { getPayingTeam, type Transfer } from '@/features/season/transfers';
import { cn, formatNumber } from '@/lib';

type TransferCostProps = {
  transfer: Transfer;
};

export const TransferCost = ({ transfer }: TransferCostProps) => {
  const hasCost = transfer.cost !== 0;

  return (
    <div
      className={cn(
        'flex flex-[0_0_180px] flex-col items-end justify-center gap-1 border-l p-4 text-right',
        hasCost && 'bg-background/35',
      )}
    >
      {hasCost ? (
        <>
          <span
            className={
              'inline-flex items-center gap-1.5 font-mono font-semibold text-base text-value tabular-nums'
            }
          >
            <CoinsIcon aria-hidden={true} className={'size-3.5'} />
            {formatNumber(Math.abs(transfer.cost))}
          </span>
          <span className={'text-muted-foreground text-xs'}>
            {`pagos por ${getPayingTeam(transfer).name}`}
          </span>
        </>
      ) : (
        <span className={'text-muted-foreground text-xs'}>Troca sem coins</span>
      )}
    </div>
  );
};
