import type {
  GoalLeader,
  NextMatchSummary,
  TournamentFormat,
} from '@/features/season/tournaments';
import { useTournament } from '@/features/season/tournaments';
import { formatDate } from '@/lib';

const getGamesInThisPhase = (playedMatches: number, totalMatches: number) => {
  const value = `${playedMatches}/${totalMatches}`;

  const sub =
    totalMatches > 0
      ? `${Math.round((playedMatches / totalMatches) * 100)}% disputado`
      : 'Nenhum jogo gerado';

  return {
    value,
    sub,
  };
};

const getTopScorer = (topScorer?: GoalLeader | null) => {
  const sub = topScorer
    ? `${topScorer.team.name} · ${topScorer.count} gols`
    : 'Nenhum gol registrado';

  return {
    value: topScorer?.player.name ?? '-',
    sub,
  };
};

// CHAMPIONS tem um único grupo ("A") na fase de liga — "Grupo A" não
// diz nada, então mostramos o nome da fase no lugar.
const getNextMatchContext = (
  nextMatch: NextMatchSummary,
  format: TournamentFormat | undefined,
) => {
  if (!nextMatch.groupLabel) return nextMatch.phaseName;

  const roundSuffix = nextMatch.round ? ` · Rodada ${nextMatch.round}` : '';
  const groupName =
    format === 'CHAMPIONS'
      ? nextMatch.phaseName
      : `Grupo ${nextMatch.groupLabel}`;

  return `${groupName}${roundSuffix}`;
};

const getNextMatch = (
  nextMatch: NextMatchSummary | null | undefined,
  format: TournamentFormat | undefined,
) => {
  const value = nextMatch
    ? `${nextMatch.homeTeam.name} x ${nextMatch.awayTeam?.name ?? 'Bye'}`
    : '-';

  const nextMatchContext = nextMatch
    ? getNextMatchContext(nextMatch, format)
    : null;

  return {
    value,
    sub: nextMatchContext ?? 'Nenhuma partida pendente',
  };
};

export const useTournamentDetailDashboard = (id?: string) => {
  const { data: dashboard } = useTournament(id);

  const totalMatches = dashboard?.totalMatches ?? 0;
  const playedMatches = dashboard?.playedMatches ?? 0;

  const gamesInThisPhase = getGamesInThisPhase(playedMatches, totalMatches);
  const topScorer = getTopScorer(dashboard?.topScorer);
  const nextMatch = getNextMatch(dashboard?.nextMatch, dashboard?.format);

  const getCreatedAt = () => {
    if (!dashboard?.createdAt) return '-';

    return formatDate(dashboard.createdAt);
  };

  return {
    gamesInThisPhase,
    topScorer,
    nextMatch,
    name: dashboard?.name,
    format: dashboard?.format,
    currentPhase: dashboard?.currentPhase,
    maxTeams: dashboard?.maxTeams,
    createdAt: getCreatedAt(),
  };
};
