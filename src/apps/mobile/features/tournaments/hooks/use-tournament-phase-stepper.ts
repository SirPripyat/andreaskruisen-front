import {
  getTournamentPhaseSteps,
  type PhaseStep,
  useTournament,
} from '@/features/season/tournaments';
export const useTournamentPhaseStepper = (
  tournamentId: string | undefined,
): PhaseStep[] => {
  const { data: tournament } = useTournament(tournamentId);

  return getTournamentPhaseSteps(tournament);
};
