import type {
  MatchPenalties,
  MatchPlayerOption,
  TeamOwner,
  TeamSummary,
} from '@/features/season/tournaments';

// Endpoints do hall da fama (GET /tournaments/hall-of-fame/*?format=...):
// tudo escopado pela temporada selecionada e calculado sobre as "edições"
// — torneios já encerrados daquele formato.

export type HallOfFameTournament = {
  id: string;
  name: string;
  finishedAt: string;
};

export type HallOfFameTeam = {
  team: TeamSummary;
  // null = time de CPU (sem Squad na temporada).
  owner: TeamOwner | null;
};

export type HallOfFameMatchSummary = {
  matchId: string;
  tournament: HallOfFameTournament;
  phaseName: string;
  home: HallOfFameTeam;
  away: HallOfFameTeam;
  homeGoals: number;
  awayGoals: number;
  penalties: MatchPenalties | null;
};

// GET /tournaments/hall-of-fame/champions — mais recente primeiro.
export type HallOfFameChampionEdition = {
  tournament: HallOfFameTournament;
  champion: HallOfFameTeam | null;
  runnerUp: HallOfFameTeam | null;
  // null em LEAGUE (o título é decidido na tabela).
  final: HallOfFameMatchSummary | null;
};

// GET /tournaments/hall-of-fame/titles
export type TitleCount = {
  titles: number;
  runnerUps: number;
  semifinals: number;
};

export type OwnerTitleRanking = TitleCount & { owner: TeamOwner };

export type TeamTitleRanking = TitleCount & HallOfFameTeam;

// Só sequências de 2+ títulos seguidos.
export type TitleStreak = HallOfFameTeam & {
  length: number;
  tournaments: HallOfFameTournament[];
};

export type HallOfFameTitles = {
  byOwner: OwnerTitleRanking[];
  byTeam: TeamTitleRanking[];
  streaks: TitleStreak[];
};

// GET /tournaments/hall-of-fame/players — o time de cada jogador é aquele
// pelo qual ele mais marcou/deu assistências (time no momento do gol).
export type GoalContribution = {
  player: MatchPlayerOption;
  team: TeamSummary;
  goals: number;
  assists: number;
  total: number;
};

export type HatTrick = {
  player: MatchPlayerOption;
  team: TeamSummary;
  goals: number;
  match: HallOfFameMatchSummary;
};

export type GoldenBoot = {
  tournament: HallOfFameTournament;
  // Mais de um em caso de empate na artilharia.
  leaders: { player: MatchPlayerOption; team: TeamSummary; goals: number }[];
};

export type DecisiveScorer = {
  player: MatchPlayerOption;
  team: TeamSummary;
  knockoutGoals: number;
  finalGoals: number;
};

// Craque do Campeonato eleito em cada edição (só eleições encerradas).
export type HallOfFameMvp = {
  tournament: HallOfFameTournament;
  player: MatchPlayerOption;
  team: TeamSummary;
  // null = time de CPU.
  owner: TeamOwner | null;
  points: number;
  maxPoints: number;
  firstVotes: number;
};

export type HallOfFamePlayers = {
  goalContributions: GoalContribution[];
  hatTricks: HatTrick[];
  goldenBoots: GoldenBoot[];
  decisiveGoals: DecisiveScorer[];
  mvps: HallOfFameMvp[];
};

// GET /tournaments/hall-of-fame/records
export type PenaltyKing = {
  owner: TeamOwner;
  shootoutsWon: number;
  shootoutsPlayed: number;
};

export type HallOfFameRecords = {
  biggestWins: HallOfFameMatchSummary[];
  highestScoringMatches: HallOfFameMatchSummary[];
  penaltyKings: PenaltyKing[];
};

// GET /tournaments/hall-of-fame/campaigns
export type GroupCampaignStanding = {
  position: number;
  teamId: string;
  played: number;
  wins: number;
  draws: number;
  losses: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  points: number;
  // 0–100, uma casa.
  winPercentage: number;
};

export type GroupCampaign = HallOfFameTeam & {
  tournament: HallOfFameTournament;
  standing: GroupCampaignStanding;
};

export type EditionTeamGoals = HallOfFameTeam & {
  matches: number;
  goalsFor: number;
  goalsAgainst: number;
  // goalsFor/goalsAgainst por partida, 2 casas.
  average: number;
};

export type EditionAttackDefense = {
  tournament: HallOfFameTournament;
  bestAttack: EditionTeamGoals | null;
  bestDefense: EditionTeamGoals | null;
};

export type OwnerRecord = {
  owner: TeamOwner;
  editions: number;
  played: number;
  wins: number;
  draws: number;
  losses: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  points: number;
  // 0–100, uma casa.
  winPercentage: number;
};

export type HallOfFameCampaigns = {
  bestGroupCampaignsByPoints: GroupCampaign[];
  bestGroupCampaignsByGoalDifference: GroupCampaign[];
  attackDefenseByEdition: EditionAttackDefense[];
  ownerRecords: OwnerRecord[];
};
