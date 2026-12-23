import { api } from '@/lib';
import type { MvpCandidate } from '../types';

export const searchMvpCandidates = (tournamentId: string, search: string) =>
  api
    .get<MvpCandidate[]>(`/tournaments/${tournamentId}/mvp/candidates`, {
      params: { search: search || undefined },
    })
    .then((res) => res.data);
