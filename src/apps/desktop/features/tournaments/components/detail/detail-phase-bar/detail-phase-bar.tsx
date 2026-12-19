import {
  isDecisivePhase,
  type TournamentDetail,
} from '@/features/season/tournaments';
import { cn } from '@/lib';
import { AdvancePhaseButton } from './advance-phase-button';
import { FinishTournamentButton } from './finish-tournament-button';
import { FinishedBanner } from './finished-banner';
import { PhaseStatus } from './phase-status';

type DetailPhaseBarProps = {
  tournament: TournamentDetail;
};

export const DetailPhaseBar = ({ tournament }: DetailPhaseBarProps) => {
  const {
    id,
    format,
    currentPhase,
    finishedAt,
    champion,
    totalMatches,
    playedMatches,
    remainingMatches,
  } = tournament;

  if (finishedAt) return <FinishedBanner champion={champion} />;

  if (!currentPhase) return null;

  const decisive = isDecisivePhase(format, currentPhase.name);
  const allPlayed = totalMatches > 0 && playedMatches === totalMatches;

  const readyTone = decisive
    ? 'border-value bg-warning-surface/60'
    : 'border-accent bg-accent-surface/60';

  return (
    <section
      className={cn(
        'flex flex-wrap items-center justify-between gap-3 rounded-[14px] border py-3 pr-3 pl-4.5',
        allPlayed ? readyTone : 'border-border-strong border-dashed',
      )}
    >
      <PhaseStatus
        phaseName={currentPhase.name}
        decisive={decisive}
        allPlayed={allPlayed}
        remainingMatches={remainingMatches}
      />

      {decisive ? (
        <FinishTournamentButton tournamentId={id} disabled={!allPlayed} />
      ) : (
        <AdvancePhaseButton
          tournamentId={id}
          phaseId={currentPhase.id}
          disabled={!allPlayed}
        />
      )}
    </section>
  );
};
