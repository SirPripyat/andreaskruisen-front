import { ArrowRightLeftIcon, TicketPercentIcon } from 'lucide-react';
import { StatusBadge } from '@/components';
import type { NegotiationWindow } from '@/features/admin/negotiation-window';
import { cn, formatShortDate } from '@/lib';
import { KICKER_CLASS } from '../../constants';

type WindowPanelHeaderProps = {
  openWindow: NegotiationWindow;
};

export const WindowPanelHeader = ({ openWindow }: WindowPanelHeaderProps) => (
  <div className={'flex items-center gap-4'}>
    <span
      className={
        'grid size-16 shrink-0 place-items-center rounded-2xl bg-muted text-accent'
      }
    >
      <ArrowRightLeftIcon
        aria-hidden={true}
        className={'size-7.5'}
        strokeWidth={1.75}
      />
    </span>
    <div className={'flex min-w-0 flex-1 flex-col gap-1'}>
      <span className={KICKER_CLASS}>{'Janela de transferências'}</span>
      <span
        className={
          'font-display font-extrabold text-[34px] uppercase leading-none'
        }
      >
        {`Janela #${openWindow.sequence}`}
      </span>
      <span className={'text-[13px] text-muted-foreground'}>
        {`Aberta desde ${formatShortDate(openWindow.openedAt)} · por ${openWindow.openedBy.name}`}
      </span>
    </div>
    <StatusBadge
      tone={openWindow.feeEnabled ? 'value' : 'muted'}
      className={cn(
        'gap-1.5 self-start',
        openWindow.feeEnabled && 'bg-value/14',
      )}
    >
      <TicketPercentIcon aria-hidden={true} className={'size-3'} />
      {openWindow.feeEnabled ? 'Com taxa' : 'Sem taxa'}
    </StatusBadge>
  </div>
);
