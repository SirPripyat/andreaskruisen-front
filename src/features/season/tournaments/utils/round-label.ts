type RoundProgress = {
  currentRound: number | null;
  totalRounds: number | null;
};

// "Rodada X de Y", ou null quando a fase não tem rodada — cada tela decide o
// fallback com `??`.
export const formatRoundLabel = ({
  currentRound,
  totalRounds,
}: RoundProgress) =>
  currentRound === null || totalRounds === null
    ? null
    : `Rodada ${currentRound} de ${totalRounds}`;
