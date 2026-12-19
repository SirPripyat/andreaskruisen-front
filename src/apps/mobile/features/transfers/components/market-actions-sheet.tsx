import { ChevronRightIcon } from 'lucide-react';
import {
  BottomSheet,
  BottomSheetBody,
  BottomSheetHeader,
} from '@/apps/mobile/components';
import type { SheetHandle } from '@/components/ui';
import { Button } from '@/components/ui';
import type { NegotiationWindowStatus } from '@/features/admin/negotiation-window';
import { useMeCoins } from '@/features/season/clubs';
import { cn, formatNumber } from '@/lib';
import {
  MARKET_OPERATIONS,
  type NegotiateMode,
} from '@/shared/features/transfers';

type MarketActionsSheetProps = {
  handle: SheetHandle;
  windowStatus?: NegotiationWindowStatus;
  isDisabled: boolean;
  onDirectNegotiation: () => void;
  onCpuTransfer: () => void;
};

const describeContext = (
  windowStatus: NegotiationWindowStatus | undefined,
  coins: number | undefined,
) => {
  if (!windowStatus?.open)
    return 'Janela fechada · peça pro admin abrir pra criar operações.';

  const windowText = `Janela #${windowStatus.open.sequence} aberta`;

  if (coins === undefined) return windowText;

  return `${windowText} · você tem ${formatNumber(coins)} moedas`;
};

export const MarketActionsSheet = ({
  handle,
  windowStatus,
  isDisabled,
  onDirectNegotiation,
  onCpuTransfer,
}: MarketActionsSheetProps) => {
  const { data: meCoins } = useMeCoins();
  const coins = meCoins?.hasTeam ? meCoins.coins : undefined;

  const handlers: Record<NegotiateMode, () => void> = {
    direct: onDirectNegotiation,
    cpu: onCpuTransfer,
  };

  const select = (mode: NegotiateMode) => () => {
    handle.close();
    handlers[mode]();
  };

  return (
    <BottomSheet handle={handle}>
      <BottomSheetHeader
        title={'Nova operação'}
        description={
          <span className={cn(!windowStatus?.open && 'text-critical')}>
            {describeContext(windowStatus, coins)}
          </span>
        }
      />

      <BottomSheetBody className={'flex flex-col gap-2.5 pb-4'}>
        {MARKET_OPERATIONS.map((operation) => (
          <Button
            variant={'unstyled'}
            key={operation.mode}
            type={'button'}
            disabled={isDisabled}
            onClick={select(operation.mode)}
            className={
              'flex items-center gap-3.5 rounded-[18px] border bg-background p-3.5 text-left transition-transform active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50'
            }
          >
            <span
              className={cn(
                'flex size-12 shrink-0 items-center justify-center rounded-[14px]',
                operation.tileClassName,
              )}
            >
              <operation.icon aria-hidden={true} className={'size-6'} />
            </span>
            <span className={'flex min-w-0 flex-1 flex-col gap-0.5'}>
              <span className={'font-semibold text-base'}>
                {operation.title}
              </span>
              <span
                className={'text-[13px] text-muted-foreground leading-[18px]'}
              >
                {operation.description}
              </span>
            </span>
            <ChevronRightIcon
              aria-hidden={true}
              className={'size-4.5 shrink-0 text-muted-foreground'}
            />
          </Button>
        ))}
      </BottomSheetBody>
    </BottomSheet>
  );
};
