import { api } from '@/lib';
import type { MvpElection } from '../types';

export const getMvpElection = (tournamentId: string) =>
  api
    .get<MvpElection>(`/tournaments/${tournamentId}/mvp`)
    .then((res) => res.data);
