import { useState } from 'react';
import {
  type MvpCandidate,
  type MvpElection,
  useMvpCandidateSearch,
  useSubmitMvpNomination,
} from '@/features/season/mvp-election';

// Motivo pelo qual o candidato não pode ser indicado por esse técnico, ou
// null. Espelha nominationBlockReason do backend.
export const getNominationBlockLabel = (
  candidate: MvpCandidate,
  myTeamId: string | null,
): string | null => {
  if (candidate.team.id === myTeamId) return 'Seu elenco';
  if (candidate.status === 'CLUB_LIMIT') return 'Limite do clube';
  if (candidate.status === 'NOMINEE') return 'Já indicado';
  return null;
};

// Indicação da vaga dos técnicos: busca + seleção + envio. Com indicação já
// feita, mostra o indicado até "Alterar" (ou já começa escolhendo, com
// startPicking — o sheet do mobile só abre pra escolher).
export const useMvpNominationDraft = (
  election: MvpElection,
  {
    onSent,
    startPicking = false,
  }: { onSent?: () => void; startPicking?: boolean } = {},
) => {
  const { me, tournament } = election;
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<MvpCandidate | null>(null);
  const [isEditing, setIsEditing] = useState(startPicking);
  const submit = useSubmitMvpNomination(tournament.id);

  const sent =
    election.candidates.find(
      (candidate) => candidate.id === me.nominationCandidateId,
    ) ?? null;
  const isPicking = me.isCoach && (!sent || isEditing);
  const search = useMvpCandidateSearch(tournament.id, query, isPicking);

  const send = () => {
    if (!selected) return;
    submit.mutate(selected.id, {
      onSuccess: () => {
        setIsEditing(false);
        setSelected(null);
        setQuery('');
        onSent?.();
      },
    });
  };

  return {
    query,
    setQuery,
    options: search.data ?? [],
    isSearching: search.isFetching,
    selected,
    select: (candidate: MvpCandidate) =>
      !getNominationBlockLabel(candidate, me.teamId) && setSelected(candidate),
    blockLabelOf: (candidate: MvpCandidate) =>
      getNominationBlockLabel(candidate, me.teamId),
    sent,
    isPicking,
    isPending: submit.isPending,
    canSend: !!selected && !submit.isPending,
    ctaLabel: selected
      ? `Indicar ${selected.player.name}`
      : 'Escolha um jogador',
    send,
    startEditing: () => setIsEditing(true),
    cancelEditing: () => {
      setIsEditing(false);
      setSelected(null);
    },
  };
};
