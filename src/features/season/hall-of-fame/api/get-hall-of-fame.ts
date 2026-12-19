import type {
  HallOfFame,
  TournamentFormat,
} from '@/features/season/tournaments';
import { api, serializeQueryParams } from '@/lib';

export const getHallOfFame = (format: TournamentFormat) =>
  api
    .get<HallOfFame>('/tournaments/hall-of-fame', {
      params: serializeQueryParams({ format }),
    })
    .then((res) => res.data);
