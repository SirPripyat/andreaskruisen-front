import { ChevronsRightIcon, Loader2Icon } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui';
import { useAdvancePhase } from '@/features/season/tournaments';

type AdvancePhaseButtonProps = {
  tournamentId: string;
  phaseId: string;
  disabled: boolean;
};

export const AdvancePhaseButton = ({
  tournamentId,
  phaseId,
  disabled,
}: AdvancePhaseButtonProps) => {
  const { mutate: advancePhase, isPending } = useAdvancePhase(tournamentId);

  const handleAdvance = () =>
    advancePhase(phaseId, {
      onSuccess: () =>
        toast.success('Fase avançada — a próxima rodada já foi gerada.'),
    });

  return (
    <Button
      type={'button'}
      disabled={disabled || isPending}
      onClick={handleAdvance}
      className={'h-10 px-3.5'}
    >
      {isPending ? (
        <Loader2Icon className={'animate-spin'} />
      ) : (
        <ChevronsRightIcon />
      )}
      {isPending ? 'Avançando…' : 'Avançar fase'}
    </Button>
  );
};
