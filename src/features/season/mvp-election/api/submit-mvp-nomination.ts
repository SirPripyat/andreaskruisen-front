import { api } from '@/lib';

export const submitMvpNomination = (
  tournamentId: string,
  candidateId: string,
) => api.put(`/tournaments/${tournamentId}/mvp/nomination`, { candidateId });
