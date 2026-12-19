import { useQuery } from '@tanstack/react-query';
import type { TournamentFormat } from '@/features/season/tournaments';
import { queryKeys } from '@/lib';
import {
  getHallOfFameCampaigns,
  getHallOfFameChampions,
  getHallOfFamePlayers,
  getHallOfFameRecords,
  getHallOfFameTitles,
} from '../api';

export const useHallOfFameChampions = (format: TournamentFormat) =>
  useQuery({
    queryKey: queryKeys.tournaments.hallOfFameSection(format, 'champions'),
    queryFn: () => getHallOfFameChampions(format),
  });

export const useHallOfFameTitles = (format: TournamentFormat) =>
  useQuery({
    queryKey: queryKeys.tournaments.hallOfFameSection(format, 'titles'),
    queryFn: () => getHallOfFameTitles(format),
  });

export const useHallOfFamePlayers = (format: TournamentFormat) =>
  useQuery({
    queryKey: queryKeys.tournaments.hallOfFameSection(format, 'players'),
    queryFn: () => getHallOfFamePlayers(format),
  });

export const useHallOfFameRecords = (format: TournamentFormat) =>
  useQuery({
    queryKey: queryKeys.tournaments.hallOfFameSection(format, 'records'),
    queryFn: () => getHallOfFameRecords(format),
  });

export const useHallOfFameCampaigns = (format: TournamentFormat) =>
  useQuery({
    queryKey: queryKeys.tournaments.hallOfFameSection(format, 'campaigns'),
    queryFn: () => getHallOfFameCampaigns(format),
  });
