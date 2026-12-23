import type { MvpCandidate, MvpCoach, MvpElection } from '../types';

export const MVP_BALLOT_POINTS = [5, 3, 1] as const;
export const MVP_BALLOT_SIZE = MVP_BALLOT_POINTS.length;
export const MVP_RANK_LABELS = ['1º', '2º', '3º'] as const;
export const MVP_POINTS_LABELS = ['5 pts', '3 pts', '1 pt'] as const;

export const MVP_STAGE_STEPS = [
  { stage: 'NOMINATION', label: 'Indicação' },
  { stage: 'VOTING', label: 'Votação' },
  { stage: 'CLOSED', label: 'Resultado' },
] as const;

// Linhas do "Índice do torneio": do 1º até o último indicado pelo índice,
// incluindo quem perdeu a vaga pelo limite de clube.
export const getMvpIndexRows = (candidates: MvpCandidate[]): MvpCandidate[] => {
  const lastRank = Math.max(
    0,
    ...candidates
      .filter((candidate) => candidate.nomineeSource === 'INDEX')
      .map((candidate) => candidate.indexRank),
  );
  return candidates.filter((candidate) => candidate.indexRank <= lastRank);
};

// Os 6 indicados: os do índice na ordem do índice, o dos técnicos por último.
export const getMvpNominees = (candidates: MvpCandidate[]): MvpCandidate[] => [
  ...candidates.filter((candidate) => candidate.nomineeSource === 'INDEX'),
  ...candidates.filter((candidate) => candidate.nomineeSource === 'COACHES'),
];

// Número da vaga (1–5) de cada indicado pelo índice.
export const getMvpIndexSlots = (
  candidates: MvpCandidate[],
): Map<string, number> =>
  new Map(
    candidates
      .filter((candidate) => candidate.nomineeSource === 'INDEX')
      .map((candidate, index) => [candidate.id, index + 1]),
  );

export const hasCoachFinishedStage = (
  coach: MvpCoach,
  stage: MvpElection['stage'],
): boolean => (stage === 'NOMINATION' ? coach.hasNominated : coach.hasVoted);

export const getMvpStageProgress = (election: MvpElection) => {
  const total = election.coaches.length;
  const done = election.coaches.filter((coach) =>
    hasCoachFinishedStage(coach, election.stage),
  ).length;
  const me = election.coaches.find(
    (coach) => coach.team.id === election.me.teamId,
  );
  const amIPending = !!me && !hasCoachFinishedStage(me, election.stage);
  return { total, done, pending: total - done, amIPending };
};

// "Falta só você" / "Faltam N técnicos" — sem prazo, a etapa fecha quando
// todo mundo terminar.
export const getMvpPendingLabel = ({
  pending,
  amIPending,
}: {
  pending: number;
  amIPending: boolean;
}): string | null => {
  if (pending === 0) return null;
  if (pending === 1 && amIPending) return 'Falta só você';
  return pending === 1 ? 'Falta 1 técnico' : `Faltam ${pending} técnicos`;
};

// "Tomás Ibarra" -> "T. Ibarra"
export const getShortPlayerName = (name: string): string => {
  const parts = name.trim().split(/\s+/);
  if (parts.length < 2 || parts[0].endsWith('.')) return name;
  return `${parts[0][0]}. ${parts.slice(1).join(' ')}`;
};
