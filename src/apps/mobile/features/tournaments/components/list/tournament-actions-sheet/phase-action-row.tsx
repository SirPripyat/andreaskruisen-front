import { ChevronsRightIcon, FlagIcon, Loader2Icon } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui';
import {
  isDecisivePhase,
  type Tournament,
  useAdvancePhase,
  useTournament,
} from '@/features/season/tournaments';
import { cn } from '@/lib';
import { ACTION_ROW_CLASSES } from '../../../constants';

export type PhaseActionRowProps = {
  tournament: Tournament;
  onAdvanced: () => void;
  onFinish: () => void;
};

// Avançar fase / finalizar torneio: só aparece com o torneio em andamento e
// fica desabilitado até todas as partidas da fase atual serem disputadas.
export const PhaseActionRow = ({
  tournament,
  onAdvanced,
  onFinish,
}: PhaseActionRowProps) => {
  const { data: dashboard } = useTournament(tournament.id);
  const { mutate: advancePhase, isPending: isAdvancing } = useAdvancePhase(
    tournament.id,
  );
  const { format, currentPhase, finishedAt } = tournament;

  if (finishedAt || !currentPhase || !dashboard) return null;

  const decisive = isDecisivePhase(format, currentPhase.name);
  const allPlayed =
    dashboard.totalMatches > 0 &&
    dashboard.playedMatches === dashboard.totalMatches;
  const phaseName = currentPhase.name.toLowerCase();

  const handleAdvance = () =>
    advancePhase(currentPhase.id, {
      onSuccess: () => {
        toast.success('Fase avançada — a próxima rodada já foi gerada.');
        onAdvanced();
      },
    });

  return (
    <Button
      variant={'unstyled'}
      type={'button'}
      disabled={!allPlayed || isAdvancing}
      onClick={decisive ? onFinish : handleAdvance}
      className={cn(ACTION_ROW_CLASSES, 'py-2.5 disabled:opacity-50')}
    >
      {isAdvancing ? (
        <Loader2Icon className={'animate-spin'} />
      ) : decisive ? (
        <FlagIcon />
      ) : (
        <ChevronsRightIcon />
      )}
      <span className={'flex min-w-0 flex-col'}>
        {decisive ? 'Finalizar torneio' : 'Avançar fase'}
        {!allPlayed && (
          <span className={'font-normal text-muted-foreground text-xs'}>
            {decisive
              ? `Dispute a ${phaseName} para encerrar o torneio.`
              : `Dispute as partidas da ${phaseName} para liberar a próxima fase.`}
          </span>
        )}
      </span>
    </Button>
  );
};
