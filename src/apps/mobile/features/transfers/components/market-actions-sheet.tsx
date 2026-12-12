import type { LucideIcon } from 'lucide-react';
import { ChevronRightIcon, Cpu as CpuIcon, HandshakeIcon } from 'lucide-react';
import {
  BottomSheet,
  BottomSheetBody,
  BottomSheetHeader,
} from '@/apps/mobile/components';
import type { SheetHandle } from '@/components/ui';
import type { NegotiationWindowStatus } from '@/features/admin/negotiation-window';
import { useClub } from '@/features/season/clubs';
import { cn, formatNumber } from '@/lib';
import { useUserStore } from '@/stores';

type MarketAction = {
  title: string;
  description: string;
  icon: LucideIcon;
  tileClassName: string;
  onSelect: () => void;
};

type MarketActionsSheetProps = {
  handle: SheetHandle;
  windowStatus?: NegotiationWindowStatus;
  isDisabled: boolean;
  onDirectNegotiation: () => void;
  onCpuTransfer: () => void;
};

const describeContext = (
  windowStatus: NegotiationWindowStatus | undefined,
  coins: number | null | undefined,
) => {
  if (!windowStatus?.open)
    return 'Janela fechada · peça pro admin abrir pra criar operações.';

  const windowText = `Janela #${windowStatus.open.sequence} aberta`;

  if (coins === null || coins === undefined) return windowText;

  return `${windowText} · você tem ${formatNumber(coins)} moedas`;
};

export const MarketActionsSheet = ({
  handle,
  windowStatus,
  isDisabled,
  onDirectNegotiation,
  onCpuTransfer,
}: MarketActionsSheetProps) => {
  const { user } = useUserStore();
  const { data: club } = useClub(user?.teamId ?? undefined);

  const select = (handler: () => void) => () => {
    handle.close();
    handler();
  };

  const actions: MarketAction[] = [
    {
      title: 'Negociação direta',
      description:
        'Proponha uma troca com outro técnico, com moedas e cláusulas.',
      icon: HandshakeIcon,
      tileClassName: 'bg-accent-surface text-accent',
      onSelect: select(onDirectNegotiation),
    },
    {
      title: 'Transferência de mercado',
      description: 'Compre ou venda jogadores direto com a CPU.',
      icon: CpuIcon,
      tileClassName: 'bg-info-surface text-info',
      onSelect: select(onCpuTransfer),
    },
  ];

  return (
    <BottomSheet handle={handle}>
      <BottomSheetHeader
        title={'Nova operação'}
        description={
          <span className={cn(!windowStatus?.open && 'text-critical')}>
            {describeContext(windowStatus, club?.coins)}
          </span>
        }
      />

      <BottomSheetBody className={'flex flex-col gap-2.5 pb-4'}>
        {actions.map((action) => (
          <button
            key={action.title}
            type={'button'}
            disabled={isDisabled}
            onClick={action.onSelect}
            className={
              'flex items-center gap-3.5 rounded-[18px] border bg-background p-3.5 text-left transition-transform active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50'
            }
          >
            <span
              className={cn(
                'flex size-12 shrink-0 items-center justify-center rounded-[14px]',
                action.tileClassName,
              )}
            >
              <action.icon aria-hidden={true} className={'size-6'} />
            </span>
            <span className={'flex min-w-0 flex-1 flex-col gap-0.5'}>
              <span className={'font-semibold text-base'}>{action.title}</span>
              <span
                className={'text-[13px] text-muted-foreground leading-[18px]'}
              >
                {action.description}
              </span>
            </span>
            <ChevronRightIcon
              aria-hidden={true}
              className={'size-4.5 shrink-0 text-muted-foreground'}
            />
          </button>
        ))}
      </BottomSheetBody>
    </BottomSheet>
  );
};
