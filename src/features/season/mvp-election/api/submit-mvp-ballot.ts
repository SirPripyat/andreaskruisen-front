import { api } from '@/lib';

export const submitMvpBallot = (tournamentId: string, candidateIds: string[]) =>
  api.put(`/tournaments/${tournamentId}/mvp/ballot`, { candidateIds });
