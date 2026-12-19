import { api } from '@/lib';
import type { TournamentListItem } from '../types';

export const listTournaments = () =>
  api.get<TournamentListItem[]>('/tournaments').then((res) => res.data);
