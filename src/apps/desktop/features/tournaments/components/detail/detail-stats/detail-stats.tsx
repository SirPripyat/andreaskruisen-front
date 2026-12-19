import {
  formatRoundLabel,
  getShortPhaseName,
  type TournamentDetail,
} from '@/features/season/tournaments';
import {
  type LeagueProgress,
  useLeagueProgress,
} from '@/shared/features/tournaments';
import { leaderSub, leaderValue } from '../../../utils';
import { StatTile } from './stat-tile';

type DetailStatsProps = {
  tournament: TournamentDetail;
};

type ProgressValueParameters = Pick<
  TournamentDetail,
  'currentPhase' | 'finishedAt' | 'totalRounds' | 'currentRound'
> & {
  progress: LeagueProgress | null;
};

const getProgressValue = (parameters: ProgressValueParameters) => {
  if (parameters.finishedAt) return 'Encerrado';

  if (!parameters.currentPhase) return '—';

  return (
    formatRoundLabel(
      parameters.progress ?? {
        currentRound: parameters.currentRound,
        totalRounds: parameters.totalRounds,
      },
    ) ?? getShortPhaseName(parameters.currentPhase.name)
  );
};

export const DetailStats = ({ tournament }: DetailStatsProps) => {
  const leagueProgress = useLeagueProgress(tournament.id);
  const {
    playedMatches,
    totalMatches,
    remainingMatches,
    currentRound,
    totalRounds,
    currentPhase,
    finishedAt,
  } = tournament;

  const percent =
    totalMatches > 0 ? Math.round((playedMatches / totalMatches) * 100) : 0;

  const progressSub =
    totalMatches > 0
      ? `${playedMatches}/${totalMatches} jogos disputados`
      : 'Nenhum jogo gerado';

  const progressValue = getProgressValue({
    currentPhase,
    currentRound,
    finishedAt,
    totalRounds,
    progress: leagueProgress,
  });

  return (
    <section
      aria-label={'Resumo do torneio'}
      className={'grid grid-cols-4 overflow-hidden rounded-2xl border'}
    >
      <StatTile
        label={finishedAt ? 'Torneio' : 'Progresso da fase'}
        value={progressValue}
        percent={currentPhase && !finishedAt ? percent : undefined}
        sub={progressSub}
      />
      <StatTile
        label={'Artilheiro'}
        value={leaderValue(tournament.topScorer)}
        sub={leaderSub(tournament.topScorer, 'gols', 'Nenhum gol registrado')}
      />
      <StatTile
        label={'Líder de assistências'}
        value={leaderValue(tournament.topAssist)}
        sub={leaderSub(
          tournament.topAssist,
          'assist.',
          'Nenhuma assistência registrada',
        )}
      />
      <StatTile
        label={'Jogos restantes'}
        value={currentPhase && !finishedAt ? String(remainingMatches) : '—'}
        sub={
          finishedAt
            ? 'Todos os jogos disputados'
            : currentPhase
              ? `na ${currentPhase.name.toLowerCase()}`
              : 'Nenhuma fase gerada'
        }
      />
    </section>
  );
};
