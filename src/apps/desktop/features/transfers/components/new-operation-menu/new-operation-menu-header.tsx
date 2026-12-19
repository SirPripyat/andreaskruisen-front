import type { NegotiationWindow } from '@/features/admin/negotiation-window';
import { formatNumber } from '@/lib';

type NewOperationMenuHeaderProps = {
  openWindow: NegotiationWindow | null;
  coins: number | undefined;
};

export const NewOperationMenuHeader = ({
  openWindow,
  coins,
}: NewOperationMenuHeaderProps) => (
  <div className={'flex flex-col gap-1 px-1 pt-0.5 pb-1.5'}>
    <span
      className={
        'font-display font-extrabold text-[22px] uppercase leading-none'
      }
    >
      {'Nova operação'}
    </span>
    {openWindow && (
      <span className={'text-[13px] text-muted-foreground'}>
        {`Janela #${openWindow.sequence} aberta`}
        {coins !== undefined && (
          <>
            {' · você tem '}
            <span className={'font-semibold text-value'}>
              {`${formatNumber(coins)} coins`}
            </span>
          </>
        )}
      </span>
    )}
  </div>
);
