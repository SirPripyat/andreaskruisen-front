import {
  getTournamentPhaseSteps,
  type Tournament,
} from '@/features/season/tournaments';
import { PhasePill } from './phase-pill';

type PhaseTrailProps = {
  tournament: Tournament;
};

export const PhaseTrail = ({ tournament }: PhaseTrailProps) => {
  const steps = getTournamentPhaseSteps(tournament);

  if (steps.length === 0) return null;

  return (
    <ol
      aria-label={'Fases do torneio'}
      className={'flex flex-wrap items-center gap-2'}
    >
      {steps.map((step, index) => (
        <PhasePill index={index} step={step} key={step.id} />
      ))}
    </ol>
  );
};
