import { CheckIcon, XIcon } from 'lucide-react';
import { Button } from '@/components/ui';
import { useAnswerNegotiation } from '../../hooks';

type AwaitingActionsProps = {
  negotiationId: string;
};

export const AwaitingActions = ({ negotiationId }: AwaitingActionsProps) => {
  const { accept, reject, isAccepting, isRejecting, isBusy } =
    useAnswerNegotiation(negotiationId);

  return (
    <div className={'mt-auto flex gap-2'}>
      <Button
        className={
          'h-10 flex-1 border-white bg-white text-[#14121a] hover:bg-white/90'
        }
        disabled={isBusy}
        onClick={accept}
      >
        <CheckIcon />
        {isAccepting ? 'Aceitando...' : 'Aceitar'}
      </Button>
      <Button
        variant={'outline'}
        className={
          'h-10 flex-1 border-white/55 bg-transparent text-white hover:bg-white/10 hover:text-white'
        }
        disabled={isBusy}
        onClick={reject}
      >
        <XIcon />
        {isRejecting ? 'Rejeitando...' : 'Rejeitar'}
      </Button>
    </div>
  );
};
