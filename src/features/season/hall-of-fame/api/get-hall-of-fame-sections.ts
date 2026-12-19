import type { TournamentFormat } from '@/features/season/tournaments';
import { api, serializeQueryParams } from '@/lib';
import type {
  HallOfFameCampaigns,
  HallOfFameChampionEdition,
  HallOfFamePlayers,
  HallOfFameRecords,
  HallOfFameTitles,
} from '../types';

const getSection = <Data>(section: string, format: TournamentFormat) =>
  api
    .get<Data>(`/tournaments/hall-of-fame/${section}`, {
      params: serializeQueryParams({ format }),
    })
    .then((res) => res.data);

export const getHallOfFameChampions = (format: TournamentFormat) =>
  getSection<HallOfFameChampionEdition[]>('champions', format);

export const getHallOfFameTitles = (format: TournamentFormat) =>
  getSection<HallOfFameTitles>('titles', format);

export const getHallOfFamePlayers = (format: TournamentFormat) =>
  getSection<HallOfFamePlayers>('players', format);

export const getHallOfFameRecords = (format: TournamentFormat) =>
  getSection<HallOfFameRecords>('records', format);

export const getHallOfFameCampaigns = (format: TournamentFormat) =>
  getSection<HallOfFameCampaigns>('campaigns', format);
