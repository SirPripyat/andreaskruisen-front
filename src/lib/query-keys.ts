import type { ListLeaguesQuery } from '@/features/admin/leagues/types';
import type { ListNationalitiesQuery } from '@/features/admin/nationalities/types';
import type { ListPlayersQuery } from '@/features/admin/players/types';
import type { ListTeamsQuery } from '@/features/admin/teams/types';
import type { ListClubsQuery } from '@/features/season/clubs/types';
import type { ListNegotiationsQuery } from '@/features/season/negotiations/types';
import type {
  GetTournamentFixturesQuery,
  ListTournamentMatchesQuery,
  TournamentFormat,
} from '@/features/season/tournaments';
export const queryKeys = {
  me: {
    detail: ['me'] as const,
    activeSeason: ['me', 'seasons', 'active'] as const,
    dashboard: ['me', 'dashboard'] as const,
    coins: ['me', 'coins'] as const,
  },

  avatar: ['avatar'] as const,

  users: ['users'] as const,

  players: {
    all: ['players'] as const,
    list: (query: ListPlayersQuery) => ['players', query] as const,
  },

  importJobs: {
    all: ['import-jobs'] as const,
    detail: (id: string | undefined) => ['import-job', id] as const,
  },

  seasonPlayers: {
    all: ['season-players'] as const,
    list: (query: ListPlayersQuery) => ['season-players', query] as const,
    infiniteList: (query: Omit<ListPlayersQuery, 'page'>) =>
      ['season-players', 'infinite', query] as const,
    detail: (id: string | undefined) => ['season-player', id] as const,
    similar: (id: string | undefined, limit?: number) =>
      ['season-player', id, 'similar', limit] as const,
  },

  leagues: {
    all: ['leagues'] as const,
    list: (query: ListLeaguesQuery) => ['leagues', query] as const,
    detail: (id: string | undefined) => ['league', id] as const,
  },

  nationalities: {
    all: ['nationalities'] as const,
    list: (query: ListNationalitiesQuery) => ['nationalities', query] as const,
    detail: (id: string | undefined) => ['nationality', id] as const,
  },

  seasons: {
    all: ['seasons'] as const,
    detail: (id: string | undefined) => ['season', id] as const,
  },

  teams: {
    all: ['teams'] as const,
    list: (query: ListTeamsQuery) => ['teams', query] as const,
  },

  teamsPublic: {
    all: ['teams-public'] as const,
    list: (query: ListTeamsQuery) => ['teams-public', query] as const,
  },

  team: {
    all: ['team'] as const,
    detail: (id: string | undefined) => ['team', id] as const,
    titles: (id: string | undefined) => ['team-titles', id] as const,
  },

  clubs: (query: ListClubsQuery) => ['clubs', query] as const,

  clubsInfinite: (query: Omit<ListClubsQuery, 'page'>) =>
    ['clubs', 'infinite', query] as const,

  club: {
    all: ['club'] as const,
    detail: (id: string | undefined) => ['club', id] as const,
    titles: (id: string | undefined) => ['club-titles', id] as const,
  },

  negotiations: {
    all: ['negotiations'] as const,
    list: (query: ListNegotiationsQuery) => ['negotiations', query] as const,
  },

  negotiationWindow: {
    status: ['negotiation-window'] as const,
  },

  transfers: {
    all: ['transfers'] as const,
    list: (query: { teamId?: string }) => ['transfers', 'list', query] as const,
    quote: (
      outgoingPlayerIds: string[],
      incomingPlayerIds: string[],
      useCoupon: boolean,
    ) =>
      [
        'transfers',
        'quote',
        outgoingPlayerIds,
        incomingPlayerIds,
        useCoupon,
      ] as const,
  },

  lineup: {
    all: ['lineup'] as const,
    detail: (teamId: string | undefined) => ['lineup', teamId] as const,
  },

  roster: {
    all: ['roster'] as const,
    detail: (teamId: string | undefined) => ['roster', teamId] as const,
  },

  squads: ['squads'] as const,

  coinTransactions: {
    detail: (teamId: string | undefined) =>
      ['coin-transactions', teamId] as const,
  },

  tournaments: {
    all: ['tournaments'] as const,
    detail: (tournamentId: string | undefined) =>
      ['tournament', tournamentId] as const,
    fixtures: (
      tournamentId: string | undefined,
      query?: GetTournamentFixturesQuery,
    ) => ['tournament', tournamentId, 'fixtures', query] as const,
    matches: (
      tournamentId: string | undefined,
      query: ListTournamentMatchesQuery,
    ) => ['tournament', tournamentId, 'matches', query] as const,
    match: (tournamentId: string | undefined, matchId: string | undefined) =>
      ['tournament', tournamentId, 'matches', matchId] as const,
    matchHeadToHead: (
      tournamentId: string | undefined,
      matchId: string | undefined,
    ) =>
      ['tournament', tournamentId, 'matches', matchId, 'head-to-head'] as const,
    situation: (
      tournamentId: string | undefined,
      query?: { onlyOwnedTeams?: boolean; round?: number },
    ) => ['tournament', tournamentId, 'situation', query] as const,
    group: (
      tournamentId: string | undefined,
      groupLabel: string | undefined,
      query?: { round?: number },
    ) => ['tournament', tournamentId, 'group', groupLabel, query] as const,
    topAssists: (tournamentId: string | undefined) =>
      ['tournament', tournamentId, 'top-assists'] as const,
    topScorers: (tournamentId: string | undefined) =>
      ['tournament', tournamentId, 'top-scorers'] as const,
    mvp: (tournamentId: string | undefined) =>
      ['tournament', tournamentId, 'mvp'] as const,
    mvpCandidates: (tournamentId: string | undefined, search: string) =>
      ['tournament', tournamentId, 'mvp', 'candidates', search] as const,
    hallOfFame: (format: TournamentFormat) =>
      ['tournaments', 'hall-of-fame', format] as const,
    hallOfFameSection: (
      format: TournamentFormat,
      section: 'champions' | 'titles' | 'players' | 'records' | 'campaigns',
    ) => ['tournaments', 'hall-of-fame', format, section] as const,
  },
} as const;
