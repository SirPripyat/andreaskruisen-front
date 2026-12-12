import { z } from 'zod';
import { POSITION_CODES } from '@/features/admin/players';
import {
  NEGOTIATION_CLAUSE_TYPES,
  NEGOTIATION_STATUSES,
} from '@/features/season/negotiations';
import { TOURNAMENT_FORMATS } from '@/features/season/tournaments';
import { transferSchema } from '@/shared/features/transfers';

const matchOutcomeSchema = z.enum(['V', 'E', 'D']);

const dashboardRecentMatchSchema = z.object({
  result: matchOutcomeSchema,
  opponentName: z.string(),
  goalsFor: z.number(),
  goalsAgainst: z.number(),
});

export type DashboardRecentMatch = z.infer<typeof dashboardRecentMatchSchema>;

const dashboardTeamSchema = z.object({
  id: z.string(),
  name: z.string(),
  crestUrl: z.string(),
  leagueName: z.string(),
  formation: z.string().nullable(),
  coins: z.number(),
  couponBalance: z.number(),
  pointsPercentage: z.number().nullable(),
  campaign: z.object({
    games: z.number(),
    wins: z.number(),
    draws: z.number(),
    losses: z.number(),
    goalsFor: z.number(),
    goalsAgainst: z.number(),
    points: z.number(),
  }),
  lastMatches: z.array(dashboardRecentMatchSchema),
});

export type DashboardTeam = z.infer<typeof dashboardTeamSchema>;

const negotiationPlayerSummarySchema = z.object({
  id: z.string(),
  name: z.string(),
  photoUrl: z.string(),
});

const negotiationSquadSummarySchema = z.object({
  squadId: z.string(),
  user: z.object({ id: z.string(), name: z.string() }),
  team: z.object({ id: z.string(), name: z.string(), crestUrl: z.string() }),
});

const negotiationClauseSchema = z.object({
  id: z.string(),
  type: z.enum(NEGOTIATION_CLAUSE_TYPES),
  amount: z.number().nullable(),
  matchesCount: z.number().nullable(),
  terms: z.string().nullable(),
  player: negotiationPlayerSummarySchema,
});

const dashboardNegotiationSchema = z.object({
  id: z.string(),
  seasonId: z.string(),
  proposingSquadId: z.string(),
  targetSquadId: z.string(),
  status: z.enum(NEGOTIATION_STATUSES),
  coinAmount: z.number().nullable(),
  createdAt: z.iso.datetime(),
  resolvedAt: z.iso.datetime().nullable(),
  proposingSquad: negotiationSquadSummarySchema,
  targetSquad: negotiationSquadSummarySchema,
  outgoingPlayers: z.array(negotiationPlayerSummarySchema),
  incomingPlayers: z.array(negotiationPlayerSummarySchema),
  clauses: z.array(negotiationClauseSchema),
  outgoingOverallSum: z.number().nullable(),
  incomingOverallSum: z.number().nullable(),
  feeEnabled: z.boolean().nullable(),
});

export type DashboardNegotiation = z.infer<typeof dashboardNegotiationSchema>;

const dashboardNegotiationsSchema = z.object({
  pendingCount: z.number(),
  latestPending: z.array(dashboardNegotiationSchema),
});

export type DashboardNegotiations = z.infer<typeof dashboardNegotiationsSchema>;

const dashboardSquadPlayerSchema = z.object({
  name: z.string(),
  photoUrl: z.string().nullable(),
  overallRating: z.number(),
  position: z.enum(POSITION_CODES),
});

export type DashboardSquadPlayer = z.infer<typeof dashboardSquadPlayerSchema>;

const dashboardSquadSchema = z.object({
  averages: z.record(
    z.enum(['GOL', 'DEF', 'MEI', 'ATA']),
    z.number().nullable(),
  ),
  topPlayer: dashboardSquadPlayerSchema.nullable(),
  playerCount: z.number(),
  startersAverageOverall: z.number().nullable(),
});

export type DashboardSquad = z.infer<typeof dashboardSquadSchema>;

export const MY_STANDING_STATUSES = [
  'ALIVE',
  'ELIMINATED',
  'CHAMPION',
  'FINISHED',
] as const;

const myStandingStatusSchema = z.enum(MY_STANDING_STATUSES);

export type MyStandingStatus = z.infer<typeof myStandingStatusSchema>;

// GROUP: o time está numa fase de tabela (liga/grupo) e traz a classificação.
// KNOCKOUT: está no mata-mata, só com o nome da fase e a situação.
const myStandingSchema = z.discriminatedUnion('type', [
  z.object({
    type: z.literal('GROUP'),
    phaseName: z.string(),
    groupLabel: z.string(),
    status: myStandingStatusSchema,
    position: z.number(),
    points: z.number(),
    goalDifference: z.number(),
    last5: z.array(z.enum(['W', 'D', 'L'])),
  }),
  z.object({
    type: z.literal('KNOCKOUT'),
    phaseName: z.string(),
    status: myStandingStatusSchema,
  }),
]);

export type DashboardMyStanding = z.infer<typeof myStandingSchema>;

const dashboardNextMatchSchema = z.object({
  id: z.string(),
  phaseName: z.string(),
  isHome: z.boolean(),
  opponent: z.object({
    id: z.string(),
    name: z.string(),
    crestUrl: z.string(),
  }),
});

export type DashboardNextMatch = z.infer<typeof dashboardNextMatchSchema>;

const dashboardTournamentSchema = z.object({
  id: z.string(),
  name: z.string(),
  format: z.enum(TOURNAMENT_FORMATS),
  myStanding: myStandingSchema.nullable(),
  nextMatch: dashboardNextMatchSchema.nullable(),
});

export type DashboardTournament = z.infer<typeof dashboardTournamentSchema>;

const dashboardUpcomingMatchSchema = z.object({
  id: z.string(),
  tournamentName: z.string(),
  phaseName: z.string(),
  round: z.number().nullable(),
  isHome: z.boolean(),
  opponent: z.object({
    name: z.string(),
    crestUrl: z.string(),
  }),
});

export type DashboardUpcomingMatch = z.infer<
  typeof dashboardUpcomingMatchSchema
>;

const dashboardMarketSchema = z.object({
  latestTransfers: z.array(transferSchema),
});

export type DashboardMarket = z.infer<typeof dashboardMarketSchema>;

export const getDashboardSchema = z.discriminatedUnion('hasTeam', [
  z.object({
    hasTeam: z.literal(false),
  }),
  z.object({
    hasTeam: z.literal(true),
    team: dashboardTeamSchema,
    negotiations: dashboardNegotiationsSchema,
    squad: dashboardSquadSchema,
    tournament: dashboardTournamentSchema.nullable(),
    nextMatches: z.array(dashboardUpcomingMatchSchema),
    market: dashboardMarketSchema,
  }),
]);

export type GetDashboardResponse = z.infer<typeof getDashboardSchema>;
