import { api } from '@/lib';
import type { MatchHeadToHead } from '../types';

export const getMatchHeadToHead = (matchId: string) =>
  api
    .get<MatchHeadToHead>(`/matches/${matchId}/head-to-head`)
    .then((res) => res.data);
