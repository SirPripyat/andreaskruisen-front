import type {
  MatchDetail,
  StandingWithOwner,
} from '@/features/season/tournaments';
import { pluralize } from '@/lib';

const GROUP_STAGE_PHASE_NAME = 'Fase de grupos';

// Linha acima do título do drawer: "Grupo B · Rodada 3", "Fase de liga ·
// Rodada 2", "Semifinal · Jogo único".
export const getMatchKicker = (match: MatchDetail | undefined) => {
  if (!match) return 'Partida';
  if (match.phaseType === 'KNOCKOUT')
    return match.phaseName ? `${match.phaseName} · Jogo único` : 'Mata-mata';

  const stage =
    match.groupLabel &&
    (!match.phaseName || match.phaseName === GROUP_STAGE_PHASE_NAME)
      ? `Grupo ${match.groupLabel}`
      : match.phaseName;
  const round = match.round ? `Rodada ${match.round}` : undefined;
  return [stage, round].filter(Boolean).join(' · ') || 'Partida';
};

export type LiveStandingRow = StandingWithOwner & {
  // Comparado com a tabela sem esta partida: subiu, caiu ou ficou.
  movement: 'up' | 'down' | null;
};

type Score = { home: number; away: number };

type LiveStandingsParams = {
  standings: StandingWithOwner[];
  homeTeamId: string;
  awayTeamId: string;
  // Placar já salvo (só quando a partida foi disputada) — sai da tabela
  // antes de entrar o rascunho.
  savedScore: Score | null;
  draftScore: Score | null;
};

const applyScore = (
  rows: StandingWithOwner[],
  homeTeamId: string,
  awayTeamId: string,
  score: Score,
  sign: 1 | -1,
) =>
  rows.map((row) => {
    const isHome = row.teamId === homeTeamId;
    if (!isHome && row.teamId !== awayTeamId) return row;

    const goalsFor = isHome ? score.home : score.away;
    const goalsAgainst = isHome ? score.away : score.home;
    const won = goalsFor > goalsAgainst;
    const drew = goalsFor === goalsAgainst;
    return {
      ...row,
      played: row.played + sign,
      wins: row.wins + (won ? sign : 0),
      draws: row.draws + (drew ? sign : 0),
      losses: row.losses + (!won && !drew ? sign : 0),
      goalsFor: row.goalsFor + sign * goalsFor,
      goalsAgainst: row.goalsAgainst + sign * goalsAgainst,
      goalDifference: row.goalDifference + sign * (goalsFor - goalsAgainst),
      points: row.points + sign * (won ? 3 : drew ? 1 : 0),
    };
  });

// Aproximação do critério do backend (pontos, saldo, gols pró); empate
// total mantém a ordem atual, que já vem com os desempates de confronto.
const rank = (rows: StandingWithOwner[]) =>
  [...rows]
    .sort(
      (a, b) =>
        b.points - a.points ||
        b.goalDifference - a.goalDifference ||
        b.goalsFor - a.goalsFor ||
        a.position - b.position,
    )
    .map((row, index) => ({ ...row, position: index + 1 }));

// Tabela "sem esta partida" (base) e com o placar do rascunho (prévia).
export const getLiveStandings = ({
  standings,
  homeTeamId,
  awayTeamId,
  savedScore,
  draftScore,
}: LiveStandingsParams): LiveStandingRow[] => {
  const base = rank(
    savedScore
      ? applyScore(standings, homeTeamId, awayTeamId, savedScore, -1)
      : standings,
  );
  if (!draftScore) return base.map((row) => ({ ...row, movement: null }));

  const basePosition = new Map(base.map((row) => [row.teamId, row.position]));
  return rank(applyScore(base, homeTeamId, awayTeamId, draftScore, 1)).map(
    (row) => {
      const before = basePosition.get(row.teamId) ?? row.position;
      return {
        ...row,
        movement:
          row.position < before ? 'up' : row.position > before ? 'down' : null,
      };
    },
  );
};

export type MatchFootStatus = {
  tone: 'error' | 'warning' | 'success' | 'info';
  text: string;
} | null;

type MatchFootStatusParams = {
  errorCount: number;
  missingScorers: number;
  goalsCount: number;
  // Vencedor dos pênaltis num empate de mata-mata, quando já decidido.
  penaltyWinnerName: string | null;
  isTiedKnockout: boolean;
};

export const getMatchFootStatus = ({
  errorCount,
  missingScorers,
  goalsCount,
  penaltyWinnerName,
  isTiedKnockout,
}: MatchFootStatusParams): MatchFootStatus => {
  if (errorCount > 0)
    return {
      tone: 'error',
      text: `Corrija ${errorCount} ${pluralize(errorCount, 'campo', 'campos')} para salvar`,
    };
  if (missingScorers > 0)
    return {
      tone: 'warning',
      text: `${missingScorers} ${pluralize(missingScorers, 'gol sem artilheiro', 'gols sem artilheiro')}`,
    };
  if (isTiedKnockout && penaltyWinnerName)
    return {
      tone: 'success',
      text: `${penaltyWinnerName} avança nos pênaltis`,
    };
  if (isTiedKnockout)
    return {
      tone: 'warning',
      text: 'Empate no mata-mata: decida nos pênaltis',
    };
  if (goalsCount === 0)
    return { tone: 'info', text: 'Salvar sem gols registra 0 × 0' };
  return null;
};

// Resultado de um jogo antigo do ponto de vista do mandante desta partida.
export const getHeadToHeadResult = (
  match: { homeTeamId: string; homeGoals: number; awayGoals: number },
  teamId: string,
): 'V' | 'E' | 'D' => {
  const isHome = match.homeTeamId === teamId;
  const goalsFor = isHome ? match.homeGoals : match.awayGoals;
  const goalsAgainst = isHome ? match.awayGoals : match.homeGoals;
  if (goalsFor > goalsAgainst) return 'V';
  if (goalsFor < goalsAgainst) return 'D';
  return 'E';
};

// Gols já salvos de cada lado (o artilheiro diz o time).
export const getSavedScore = (match: MatchDetail) => {
  const homePlayerIds = new Set(
    match.homeTeam.players.map((player) => player.id),
  );
  const home = match.goals.filter((goal) =>
    homePlayerIds.has(goal.scorer.id),
  ).length;
  return { home, away: match.goals.length - home };
};

type PenaltyWinnerParams = {
  penalties: { homeScore: string; awayScore: string } | undefined;
  homeTeamName: string;
  awayTeamName: string | undefined;
};

// Quem avança num empate de mata-mata, se os pênaltis já estão decididos.
export const getPenaltyWinnerName = ({
  penalties,
  homeTeamName,
  awayTeamName,
}: PenaltyWinnerParams) => {
  if (!penalties?.homeScore || !penalties.awayScore) return null;
  const home = Number(penalties.homeScore);
  const away = Number(penalties.awayScore);
  if (home === away) return null;
  return home > away ? homeTeamName : (awayTeamName ?? null);
};
