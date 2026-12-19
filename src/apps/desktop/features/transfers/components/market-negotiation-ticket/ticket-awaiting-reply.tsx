import { ClockIcon } from 'lucide-react';
import { cn } from '@/lib';
import { TICKET_FOOTER_CLASS } from './ticket-constants';

type TicketAwaitingReplyProps = {
  userName: string;
};

export const TicketAwaitingReply = ({ userName }: TicketAwaitingReplyProps) => (
  <div className={cn(TICKET_FOOTER_CLASS, 'justify-between')}>
    <span
      className={
        'inline-flex h-6.5 items-center gap-1.5 rounded-full bg-warning-surface px-2.5 font-semibold text-warning text-xs'
      }
    >
      <ClockIcon aria-hidden={true} className={'size-3.25'} />
      {`Aguardando ${userName}`}
    </span>
  </div>
);
