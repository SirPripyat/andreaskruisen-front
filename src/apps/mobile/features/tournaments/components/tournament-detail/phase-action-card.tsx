import {
  CheckCircle2Icon,
  ChevronsRightIcon,
  ClockIcon,
  Loader2Icon,
  TrophyIcon,
} from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui';
import {
  FinishTournamentButton,
  isDecisivePhase,
  type Tournament,
  useAdvancePhase,
  useTournament,
} from '@/features/season/tournaments';

type PhaseActionCardProps = {
  tournament: Tournament;
};

// Mesma regra do PhaseActionBar do desktop (avançar fase / finalizar
// torneio), no visual de cartão do mobile.
export const PhaseActionCard = ({ tournament }: PhaseActionCardProps) => {
  const { data: dashboard } = useTournament(tournament.id);
  const { mutate: advancePhase, isPending: isAdvancing } = useAdvancePhase(
    tournament.id,
  );

  const { format, currentPhase, finishedAt, champion } = tournament;

  if (finishedAt)
    return (
      <div
        className={
          'flex items-center gap-2 rounded-2xl border border-success bg-success-surface px-3.5 py-3 font-semibold text-sm text-success'
        }
      >
        <TrophyIcon className={'size-4 shrink-0'} />
        {champion
          ? `Torneio finalizado — ${champion.name} é o campeão.`
          : 'Torneio finalizado.'}
      </div>
    );

  if (!dashboard || !currentPhase) return null;

  const { totalMatches, playedMatches } = dashboard;
  const decisive = isDecisivePhase(format, currentPhase.name);
  const allPlayed = totalMatches > 0 && playedMatches === totalMatches;
  const phaseName = currentPhase.name.toLowerCase();

  if (!allPlayed)
    return (
      <div
        className={
          'flex items-center gap-2 rounded-2xl border border-border-strong border-dashed px-3.5 py-3 text-muted-foreground text-sm'
        }
      >
        <ClockIcon className={'size-4 shrink-0'} />
        {decisive
          ? `Dispute a ${phaseName} para encerrar o torneio.`
          : `Dispute as partidas da ${phaseName} para liberar a próxima fase.`}
      </div>
    );

  const handleAdvance = () =>
    advancePhase(currentPhase.id, {
      onSuccess: () => {
        toast.success('Fase avançada — a próxima rodada já foi gerada.');
      },
    });

  return (
    <div
      className={
        'flex flex-col gap-3 rounded-2xl border border-accent bg-accent-surface px-3.5 py-3'
      }
    >
      <span className={'flex items-center gap-2 font-medium text-sm'}>
        <CheckCircle2Icon className={'size-4 shrink-0 text-accent'} />
        {decisive
          ? `${currentPhase.name} concluída — finalize o torneio para coroar o campeão.`
          : `${currentPhase.name} concluída — a próxima fase já pode ser gerada.`}
      </span>

      {decisive ? (
        <FinishTournamentButton
          tournamentId={tournament.id}
          className={'h-11 rounded-full'}
        />
      ) : (
        <Button
          type={'button'}
          size={'lg'}
          className={'h-11 rounded-full'}
          disabled={isAdvancing}
          onClick={handleAdvance}
        >
          {isAdvancing ? (
            <Loader2Icon className={'animate-spin'} />
          ) : (
            <ChevronsRightIcon />
          )}
          {'Avançar fase'}
        </Button>
      )}
    </div>
  );
};
