import { useState } from 'react';
import {
  MVP_BALLOT_SIZE,
  type MvpCandidate,
  type MvpElection,
  useSubmitMvpBallot,
} from '@/features/season/mvp-election';

// Rascunho do voto [1º, 2º, 3º]. Toca num indicado pra entrar na próxima
// posição livre; toca de novo pra tirar. Com voto já registrado, fica
// travado até "Alterar".
export const useMvpBallotDraft = (election: MvpElection) => {
  const { me } = election;
  const submit = useSubmitMvpBallot(election.tournament.id);
  const hasVoted = me.ballot.length === MVP_BALLOT_SIZE;
  const [isEditing, setIsEditing] = useState(false);
  const [picks, setPicks] = useState<string[]>(me.ballot);

  const isLocked = !me.isCoach || (hasVoted && !isEditing);
  const missing = MVP_BALLOT_SIZE - picks.length;

  const isOwn = (candidate: MvpCandidate) => candidate.team.id === me.teamId;

  const toggle = (candidate: MvpCandidate) => {
    if (isLocked || isOwn(candidate)) return;
    setPicks((current) =>
      current.includes(candidate.id)
        ? current.filter((id) => id !== candidate.id)
        : current.length < MVP_BALLOT_SIZE
          ? [...current, candidate.id]
          : current,
    );
  };

  const confirm = () =>
    submit.mutate(picks, { onSuccess: () => setIsEditing(false) });

  const startEditing = () => {
    setPicks(me.ballot);
    setIsEditing(true);
  };

  return {
    picks,
    rankOf: (candidateId: string) => picks.indexOf(candidateId),
    isOwn,
    toggle,
    clear: () => !isLocked && setPicks([]),
    isLocked,
    isConfirmed: hasVoted && !isEditing,
    canConfirm: missing === 0 && !submit.isPending,
    isPending: submit.isPending,
    ctaLabel:
      missing === 0
        ? 'Confirmar voto'
        : missing === 1
          ? 'Falta 1 escolha'
          : `Faltam ${missing} escolhas`,
    confirm,
    startEditing,
  };
};
