import { api } from '@/lib';
import type { TournamentDetail } from '../types';

export const getTournament = (tournamentId: string) =>
  api
    .get<TournamentDetail>(`/tournaments/${tournamentId}`)
    .then((res) => res.data);
