import { CheckIcon, XIcon } from 'lucide-react';
import { Button } from '@/components/ui';
import { useAnswerNegotiation } from '../../hooks';
import { TICKET_FOOTER_CLASS } from './ticket-constants';

type TicketAnswerActionsProps = {
  negotiationId: string;
};

export const TicketAnswerActions = ({
  negotiationId,
}: TicketAnswerActionsProps) => {
  const { accept, reject, isAccepting, isRejecting, isBusy } =
    useAnswerNegotiation(negotiationId);

  return (
    <div className={TICKET_FOOTER_CLASS}>
      <Button className={'h-10 flex-1'} disabled={isBusy} onClick={accept}>
        <CheckIcon />
        {isAccepting ? 'Aceitando...' : 'Aceitar'}
      </Button>
      <Button
        variant={'outline'}
        className={'h-10 flex-1'}
        disabled={isBusy}
        onClick={reject}
      >
        <XIcon />
        {isRejecting ? 'Rejeitando...' : 'Rejeitar'}
      </Button>
    </div>
  );
};
