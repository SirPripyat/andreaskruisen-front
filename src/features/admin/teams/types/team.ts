import type {
  Confederation,
  GoalLeader,
  TeamOwner,
  TeamSummary,
} from '@/features/season';

export type Team = {
  id: string;
  name: string;
  crestUrl: string;
};

// Time visto dentro de uma temporada: owner é o usuário do Squad dele
// nessa temporada, null = time da CPU (resolvido no back).
export type SeasonTeam = Team & { owner: TeamOwner | null };

export type TeamWithRatings = Team & {
  league: { id: string; name: string; logoUrl: string };
  // Só no GET /clubs: confederação do país da liga (null se a liga não tem
  // país).
  confederation?: Confederation | null;
  averageOverallRating: number | null;
  averageDefenseRating: number | null;
  averageMidfieldRating: number | null;
  averageAttackRating: number | null;
  formation: string | null;
};

export type SeasonCampaign = {
  games: number;
  wins: number;
  draws: number;
  losses: number;
  goalsFor: number;
  goalsAgainst: number;
  points: number;
  pointsPercentage: number;
};

export type RecentMatchResult = {
  matchId: string;
  playedAt: Date;
  opponent: TeamSummary;
  goalsFor: number;
  goalsAgainst: number;
  result: 'V' | 'E' | 'D';
};

export type HeadToHeadRecord = {
  opponent: TeamSummary;
  games: number;
  wins: number;
  draws: number;
  losses: number;
};

export type TeamStats = {
  owner: TeamOwner | null;
  coins: number | null;
  couponBalance: number | null;
  seasonCampaign: SeasonCampaign | null;
  lastMatches: RecentMatchResult[];
  topScorers: GoalLeader[];
  topAssists: GoalLeader[];
  biggestVictim: HeadToHeadRecord | null;
  biggestTormentor: HeadToHeadRecord | null;
};

export type TeamDetails = TeamStats & TeamWithRatings;
