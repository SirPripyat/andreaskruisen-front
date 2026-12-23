export const TOURNAMENT_FORMATS = [
  'LEAGUE',
  'KNOCKOUT',
  'GROUP_STAGE_KNOCKOUT',
  'CHAMPIONS',
] as const;

export type TournamentFormat = (typeof TOURNAMENT_FORMATS)[number];

export const TOURNAMENT_FORMAT_LABELS: Record<TournamentFormat, string> = {
  LEAGUE: 'Liga',
  KNOCKOUT: 'Mata-mata',
  GROUP_STAGE_KNOCKOUT: 'Fase de grupos + mata-mata',
  CHAMPIONS: 'Champions',
};

// Enum fixo do backend — usado nas cotas por confederação da criação de
// torneio (ver CreateTournamentPayload.confederationQuotas).
export const CONFEDERATIONS = [
  'UEFA',
  'CONMEBOL',
  'CONCACAF',
  'CAF',
  'AFC',
  'OFC',
] as const;

export type Confederation = (typeof CONFEDERATIONS)[number];

// Confederações oferecidas nas cotas da criação — CAF e OFC ficam de fora
// porque a base não tem times delas (a cota nunca fecharia).
export const QUOTA_CONFEDERATIONS = [
  'UEFA',
  'CONMEBOL',
  'CONCACAF',
  'AFC',
] as const satisfies readonly Confederation[];

export type QuotaConfederation = (typeof QUOTA_CONFEDERATIONS)[number];

export const CONFEDERATION_LABELS: Record<Confederation, string> = {
  UEFA: 'Europa',
  CONMEBOL: 'América do Sul',
  CONCACAF: 'América do Norte, Central e Caribe',
  CAF: 'África',
  AFC: 'Ásia (inclui Austrália)',
  OFC: 'Oceania',
};

// Quantos times de cada confederação o torneio terá. Confederação sem vaga
// é omitida (o backend rejeita 0); a soma precisa bater com maxTeams.
export type ConfederationQuotas = Partial<Record<Confederation, number>>;

// Obrigatório só pra format = GROUP_STAGE_KNOCKOUT (ver isValidGroupStageSetup
// em api/format-rules.ts). Espelha GroupStageConfigSchema no backend.
export type GroupStageConfig = {
  // Quantos times por grupo.
  groupSize: number;
  // Quantos times de cada grupo avançam pro mata-mata.
  qualifiersPerGroup: number;
  // Ida e volta dentro do grupo em vez de turno único.
  doubleRound: boolean;
  // true = o sorteio concentra os times de participantes nos mesmos grupos;
  // false = distribui um por grupo, misturando com CPU.
  keepOwnedTeamsInSameGroup: boolean;
};

export type PhaseType = 'GROUP' | 'KNOCKOUT';

export type PhaseSummary = {
  id: string;
  type: PhaseType;
  order: number;
  name: string;
};

export type TeamSummary = {
  id: string;
  name: string;
  crestUrl: string;
};

export type TeamOwner = {
  id: string;
  name: string;
};

export type TournamentChampion = TeamSummary & { owner: TeamOwner | null };

export type Tournament = {
  id: string;
  seasonId: string;
  name: string;
  format: TournamentFormat;
  maxTeams: number;
  createdAt: string;
  // null = em andamento; setado via POST /tournaments/:id/finish.
  finishedAt: string | null;
  // Só a fase de maior order (a vigente) acompanha — fases seguintes só
  // existem depois que a atual termina. null após o torneio ser encerrado.
  currentPhase: PhaseSummary | null;
  // null enquanto o torneio não foi encerrado.
  champion: TournamentChampion | null;
  // Quantos times de cada grupo avançam pro mata-mata — null pra LEAGUE e
  // KNOCKOUT. Em CHAMPIONS vem 12 (os 12 primeiros da fase de liga seguem
  // vivos: 1º–4º direto às quartas, 5º–12º no playoff).
  qualifiersPerGroup: number | null;
  // Todas as fases já criadas, em ordem — fases seguintes só aparecem
  // depois que a atual termina.
  phases: PhaseSummary[];
  // Times que pegaram bye no primeiro mata-mata já gerado. Vazio enquanto
  // o mata-mata não existe.
  byeTeamIds: string[];
};

export type GroupStanding = {
  position: number;
  teamId: string;
  teamName: string;
  played: number;
  wins: number;
  draws: number;
  losses: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  points: number;
  winPercentage: number;
  teamCrestUrl: string;
  last5: ('W' | 'D' | 'L')[];
};

export type StandingWithOwner = GroupStanding & { owner: TeamOwner | null };

export type ConfrontoTeam = TeamSummary & { owner: TeamOwner | null };

export type Confronto = {
  id: string;
  homeTeam: ConfrontoTeam;
  // null = bye (ver GroupStageConfig) — o time da casa avança sem jogar.
  awayTeam: ConfrontoTeam | null;
};

// Situação da fase vigente: classificação por grupo (GROUP) ou os confrontos
// (KNOCKOUT) — nunca os dois ao mesmo tempo.
export type TournamentSituation = {
  phase: PhaseSummary;
} & (
  | { groups: Record<string, StandingWithOwner[]>; matches?: undefined }
  | { matches: Confronto[]; groups?: undefined }
);

// Classificação de um único grupo (GET /tournaments/:id/groups/:groupLabel)
// — usado onde só o grupo de uma partida específica importa, sem buscar os
// demais grupos do torneio.
export type TournamentGroupSituation = {
  phase: PhaseSummary;
  groupLabel: string;
  standings: StandingWithOwner[];
};

// Só existe quando a partida é KNOCKOUT e termina empatada no tempo normal.
export type MatchPenalties = {
  homeScore: number;
  awayScore: number;
  winnerTeamId: string;
};

export type MatchListItem = {
  id: string;
  groupLabel: string | null;
  // Rodada dentro do grupo (em CHAMPIONS, 1 a 4 na fase de liga). Só em
  // fases GROUP.
  round: number | null;
  // null = partida ainda não jogada.
  homeScore: number | null;
  awayScore: number | null;
  penalties: MatchPenalties | null;
  homeTeam: ConfrontoTeam;
  // null = bye (ver GroupStageConfig) — sem adversário, sem placar.
  awayTeam: ConfrontoTeam | null;
  // true = a fase seguinte já foi gerada a partir desta (ver POST
  // /tournaments/:id/phases/:phaseId/advance) ou o torneio já foi
  // encerrado (POST /tournaments/:id/finish) — resultado não pode mais
  // ser editado.
  locked: boolean;
};

export type MatchPlayerOption = {
  id: string;
  name: string;
  photoUrl: string;
  position: string;
};

export type MatchTeamWithPlayers = TeamSummary & {
  players: MatchPlayerOption[];
};

export type MatchGoal = {
  id: string;
  scorer: MatchPlayerOption;
  assist: MatchPlayerOption | null;
};

export type MatchDetail = {
  id: string;
  groupLabel: string | null;
  round: number | null;
  phaseType: PhaseType;
  // Nome da fase (ex.: "Fase de grupos", "Semifinal", "Fase de liga").
  phaseName?: string;
  playedAt: string | null;
  penalties: MatchPenalties | null;
  homeTeam: MatchTeamWithPlayers;
  // null = bye (ver GroupStageConfig).
  awayTeam: MatchTeamWithPlayers | null;
  goals: MatchGoal[];
  // true = a fase seguinte já foi gerada a partir desta (ver POST
  // /tournaments/:id/phases/:phaseId/advance) ou o torneio já foi
  // encerrado (POST /tournaments/:id/finish) — resultado não pode mais
  // ser editado.
  locked: boolean;
};

// Jogo antigo entre os dois times (GET /matches/:id/head-to-head).
export type HeadToHeadMatch = {
  id: string;
  playedAt: string;
  tournamentName: string;
  // Nome da fase, ou "Grupo X" nas fases de grupos.
  stageLabel: string;
  homeTeamId: string;
  awayTeamId: string;
  homeGoals: number;
  awayGoals: number;
};

// Retrospecto do confronto na temporada, sem contar a própria partida, do
// ponto de vista do mandante dela (homeWins = vitórias do mandante).
// Pênaltis não contam: decisão nos pênaltis entra como empate.
export type MatchHeadToHead = {
  matchesCount: number;
  homeWins: number;
  draws: number;
  awayWins: number;
  homeGoals: number;
  awayGoals: number;
  biggestWin: { teamId: string; goalsFor: number; goalsAgainst: number } | null;
  // Mais recentes primeiro, no máximo 5.
  recentMatches: HeadToHeadMatch[];
};

export type GoalLeader = {
  player: MatchPlayerOption;
  team: TeamSummary;
  count: number;
  // Só vêm preenchidos no Hall da Fama (GET /tournaments/hall-of-fame) —
  // o ranking por torneio (GET /tournaments/:id/top-scorers|top-assists)
  // não manda esses campos.
  matchesPlayed?: number;
  average?: number;
  titles?: number;
};

export type HallOfFameLeader = GoalLeader & {
  matchesPlayed: number;
  average: number;
  titles: number;
};

// GET /tournaments/hall-of-fame?format=... — ranking agregado por tipo de
// campeonato (não de um torneio específico), escopado pela temporada.
export type HallOfFame = {
  topScorers: HallOfFameLeader[];
  topAssists: HallOfFameLeader[];
};

export type NextMatchSummary = {
  id: string;
  phaseName: string;
  groupLabel: string | null;
  round: number | null;
  homeTeam: TeamSummary;
  // null = bye (ver GroupStageConfig).
  awayTeam: TeamSummary | null;
};

// Estatísticas da fase atual — vêm junto no GET /tournaments/:id.
export type TournamentStats = {
  totalMatches: number;
  playedMatches: number;
  remainingMatches: number;
  topScorer: GoalLeader | null;
  // Top 5 da artilharia (topScorer é o 1º) — o ranking completo fica no
  // GET /:id/top-scorers, usado só pela aba de artilharia.
  topScorers: GoalLeader[];
  topAssist: GoalLeader | null;
  nextMatch: NextMatchSummary | null;
  // Maior rodada já disputada / total de rodadas da fase atual. null quando
  // a fase não tem rodada (mata-mata) ou ainda não há partidas.
  currentRound: number | null;
  totalRounds: number | null;
};

// Campanha do time do usuário no GET /tournaments/:id — o time (nome e
// escudo), a situação dele e o próximo jogo.
export type MyTournamentCampaign = {
  team: TeamSummary;
  myStanding: MyStanding | null;
  nextMatch: NextMatchSummary | null;
};

// GET /tournaments/:id — o torneio com as estatísticas da fase atual, o
// campeão (quando encerrado) e a campanha do time do usuário.
export type TournamentDetail = Tournament &
  TournamentStats & {
    myCampaign: MyTournamentCampaign;
  };

export type MyStandingStatus = 'ALIVE' | 'ELIMINATED' | 'CHAMPION' | 'FINISHED';

export type MyStanding =
  | ({
      type: 'GROUP';
      phaseName: string;
      groupLabel: string;
      status: MyStandingStatus;
    } & Pick<GroupStanding, 'position' | 'points' | 'goalDifference' | 'last5'>)
  | {
      type: 'KNOCKOUT';
      phaseName: string;
      status: MyStandingStatus;
    };

// Progresso da fase vigente — mesmos campos de TournamentStats, mas
// enviados direto na listagem pra que cada card não precise do GET /:id.
export type TournamentProgress = Pick<
  TournamentStats,
  'currentRound' | 'totalRounds' | 'playedMatches' | 'totalMatches'
>;

// GET /tournaments — o torneio com os dados do time do usuário (quando ele
// disputa) e o progresso da fase vigente, tudo numa chamada só.
export type TournamentListItem = Tournament & {
  // true = o time do usuário disputa este torneio.
  isParticipating: boolean;
  // null quando o usuário não disputa ou ainda não há classificação.
  myStanding: MyStanding | null;
  // Próximo jogo do time do usuário na fase vigente.
  nextMatch: NextMatchSummary | null;
  // null depois que o torneio é encerrado.
  progress: TournamentProgress | null;
};

// Origem de um time preenchido automaticamente na etapa de elenco da
// criação — sem origem = escolhido à mão (fica fixo ao sortear/completar).
export type RosterAutoOrigin = 'draw' | 'best';
