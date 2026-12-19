type MatchStage = {
  tournamentName: string;
  phaseName: string;
  groupLabel?: string | null;
  round: number | null;
};

// "Liga · Fase de grupos · Grupo A · Rodada 3" — linha de contexto do
// próximo jogo (home e destaque de torneios).
export const describeNextMatchStage = ({
  tournamentName,
  phaseName,
  groupLabel,
  round,
}: MatchStage) =>
  [
    tournamentName,
    phaseName,
    groupLabel ? `Grupo ${groupLabel}` : null,
    round === null ? null : `Rodada ${round}`,
  ]
    .filter(Boolean)
    .join(' · ');
