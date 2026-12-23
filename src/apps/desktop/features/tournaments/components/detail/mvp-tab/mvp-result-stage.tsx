import type { MvpElection } from '@/features/season/mvp-election';
import type { TournamentFormat } from '@/features/season/tournaments';
import { MvpBallotsList } from './mvp-ballots-list';
import { MvpRankingTable } from './mvp-ranking-table';
import { MvpWinnerHero } from './mvp-winner-hero';

type MvpResultStageProps = {
  election: MvpElection;
  format: TournamentFormat;
};

export const MvpResultStage = ({ election, format }: MvpResultStageProps) => {
  const { result } = election;
  if (!result) return null;

  const candidatesById = new Map(
    election.candidates.map((candidate) => [candidate.id, candidate]),
  );
  const winner = candidatesById.get(result.winnerCandidateId ?? '');
  const winnerRow = result.ranking[0];

  return (
    <div className={'flex flex-col gap-6'}>
      {winner && winnerRow && (
        <MvpWinnerHero
          tournamentName={election.tournament.name}
          winner={winner}
          row={winnerRow}
          result={result}
          hallOfFameUrl={`/hall-of-fame?format=${format}`}
        />
      )}

      <div className={'flex flex-wrap items-start gap-6'}>
        <MvpRankingTable result={result} candidatesById={candidatesById} />
        {result.ballots.length > 0 && (
          <MvpBallotsList result={result} candidatesById={candidatesById} />
        )}
      </div>
    </div>
  );
};
