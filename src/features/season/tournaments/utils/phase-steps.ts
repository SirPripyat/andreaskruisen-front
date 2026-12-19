import type { Tournament } from '../types';

export type PhaseStepState = 'done' | 'now' | 'pending' | 'crowned';

export type PhaseStep = {
  id: string;
  label: string;
  state: PhaseStepState;
};

const getStepState = (isCurrent: boolean): PhaseStepState =>
  isCurrent ? 'now' : 'done';

export const getTournamentPhaseSteps = (
  tournament?: Tournament,
): PhaseStep[] => {
  if (!tournament || tournament.format === 'LEAGUE') return [];

  const { format, phases, finishedAt, currentPhase } = tournament;
  const currentPhaseId = finishedAt ? undefined : currentPhase?.id;
  const isCurrent = (phaseId: string) => phaseId === currentPhaseId;

  const groupPhases = phases.filter((phase) => phase.type === 'GROUP');
  const knockoutPhases = phases.filter((phase) => phase.type === 'KNOCKOUT');

  const groupStep: PhaseStep[] =
    groupPhases.length > 0
      ? [
          {
            id: 'groups',
            label: format === 'CHAMPIONS' ? 'Fase de liga' : 'Grupos',
            state: getStepState(
              groupPhases.some((phase) => isCurrent(phase.id)),
            ),
          },
        ]
      : [];

  const knockoutSteps = knockoutPhases.map<PhaseStep>((phase) => ({
    id: phase.id,
    label: phase.name,
    state: getStepState(isCurrent(phase.id)),
  }));

  const championStep: PhaseStep = {
    id: 'champion',
    label: 'Campeão',
    state: finishedAt ? 'crowned' : 'pending',
  };

  return [...groupStep, ...knockoutSteps, championStep];
};
