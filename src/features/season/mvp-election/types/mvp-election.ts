import type { TeamSummary } from '@/features/season/tournaments';

export type MvpElectionStage = 'NOMINATION' | 'VOTING' | 'CLOSED';

export type MvpNomineeSource = 'INDEX' | 'COACHES';

export type MvpCandidate = {
  id: string;
  player: {
    id: string;
    name: string;
    photoUrl: string;
    position: string;
  };
  team: TeamSummary;
  indexRank: number;
  indexScore: number;
  goals: number;
  assists: number;
  knockoutContributions: number;
  cleanSheets: number;
  isChampion: boolean;
  isRunnerUp: boolean;
  // Partidas jogadas pelo time.
  games: number;
  nomineeSource: MvpNomineeSource | null;
};

export type MvpCoach = {
  user: { id: string; name: string };
  team: TeamSummary;
  hasNominated: boolean;
  hasVoted: boolean;
};

export type MvpRankingRow = {
  candidateId: string;
  points: number;
  firstVotes: number;
  secondVotes: number;
  thirdVotes: number;
};

export type MvpBallot = {
  user: { id: string; name: string };
  // [1º, 2º, 3º]
  candidateIds: string[];
};

export type MvpResult = {
  winnerCandidateId: string | null;
  maxPoints: number;
  ranking: MvpRankingRow[];
  ballots: MvpBallot[];
};

export type MvpElection = {
  tournament: { id: string; name: string };
  stage: MvpElectionStage;
  coaches: MvpCoach[];
  me: {
    isCoach: boolean;
    teamId: string | null;
    nominationCandidateId: string | null;
    // [1º, 2º, 3º]; vazio se ainda não votou.
    ballot: string[];
  };
  // Os indicados + a sua indicação. A busca da vaga dos técnicos é à parte.
  candidates: MvpCandidate[];
  result: MvpResult | null;
};
