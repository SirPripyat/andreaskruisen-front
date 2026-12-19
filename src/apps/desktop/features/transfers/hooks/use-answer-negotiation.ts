import { toast } from 'sonner';
import {
  useAcceptNegotiation,
  useRejectNegotiation,
} from '@/features/season/negotiations';

// Aceitar/rejeitar uma proposta recebida, com o toast de sucesso.
export const useAnswerNegotiation = (negotiationId: string) => {
  const { mutate: acceptMutation, isPending: isAccepting } =
    useAcceptNegotiation();
  const { mutate: rejectMutation, isPending: isRejecting } =
    useRejectNegotiation();

  const accept = () =>
    acceptMutation(negotiationId, {
      onSuccess: () => toast.success('Negociação aceita.'),
    });

  const reject = () =>
    rejectMutation(negotiationId, {
      onSuccess: () => toast.success('Negociação rejeitada.'),
    });

  return {
    accept,
    reject,
    isAccepting,
    isRejecting,
    isBusy: isAccepting || isRejecting,
  };
};
