import type { TournamentDetail } from '@/features/season/tournaments';

type PhaseBarTextParameters = {
  phaseName: string;
  decisive: boolean;
  allPlayed: boolean;
};

export const getPhaseBarText = ({
  phaseName,
  decisive,
  allPlayed,
}: PhaseBarTextParameters) => {
  const lowerPhaseName = phaseName.toLowerCase();

  if (decisive && allPlayed)
    return `${phaseName} concluída — finalize o torneio para coroar o campeão.`;

  if (decisive) return `Dispute a ${lowerPhaseName} para encerrar o torneio.`;

  if (allPlayed)
    return `${phaseName} concluída — a próxima fase já pode ser gerada.`;

  return `Dispute as partidas da ${lowerPhaseName} para liberar a próxima fase.`;
};

export const getFinishedBannerText = (
  champion: TournamentDetail['champion'],
) =>
  champion
    ? `Torneio finalizado — ${champion.name} é o campeão. Os resultados não podem mais ser editados.`
    : 'Torneio finalizado. Os resultados não podem mais ser editados.';
