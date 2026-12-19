import { ChevronRightIcon } from 'lucide-react';
import { Button } from '@/components';
import { formatNumber } from '@/lib';

type WindowPanelFooterProps = {
  coins: number | undefined;
  onSeeNegotiations: () => void;
};

export const WindowPanelFooter = ({
  coins,
  onSeeNegotiations,
}: WindowPanelFooterProps) => (
  <div
    className={
      'mt-auto flex flex-wrap items-center justify-between gap-3 border-t pt-4'
    }
  >
    <span className={'text-[13px] text-muted-foreground'}>
      {coins === undefined ? (
        'Acompanhe as trocas desta janela'
      ) : (
        <>
          {'Você tem '}
          <span className={'font-semibold text-value'}>
            {`${formatNumber(coins)} coins`}
          </span>
          {' para operar nesta janela'}
        </>
      )}
    </span>

    <Button variant={'link'} onClick={onSeeNegotiations}>
      {'Ver negociações'}
      <ChevronRightIcon aria-hidden={true} className={'size-3.5'} />
    </Button>
  </div>
);
