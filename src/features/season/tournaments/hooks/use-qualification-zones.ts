import { useMemo } from 'react';
import { CHAMPIONS_DIRECT_QUALIFIERS } from '../api';
import { useTournament } from './use-tournament';

export type QualificationZones = {
  // Quantos primeiros colocados seguem vivos — null = sem zona de
  // classificação (liga, ou torneio ainda carregando).
  qualifyCount: number | null;
  // Quantos primeiros colocados vão direto à próxima fase sem jogar —
  // fixo em 4 no CHAMPIONS (o backend não expõe esse corte); null nos
  // demais formatos, onde só byeTeamIds marca quem avança direto.
  directCount: number | null;
  // Times que pegaram bye no primeiro mata-mata já gerado (ver
  // Tournament.byeTeamIds). Vazio enquanto o mata-mata não existe.
  byeTeamIds: Set<string>;
};

export const useQualificationZones = (
  tournamentId: string | undefined,
): QualificationZones => {
  const { data: tournament } = useTournament(tournamentId);
  const byeTeamIds = useMemo(
    () => new Set(tournament?.byeTeamIds ?? []),
    [tournament?.byeTeamIds],
  );

  // Liga não tem zona de classificação pra um mata-mata que não existe.
  const qualifyCount =
    tournament?.format === 'LEAGUE'
      ? null
      : (tournament?.qualifiersPerGroup ?? null);

  const directCount =
    tournament?.format === 'CHAMPIONS' ? CHAMPIONS_DIRECT_QUALIFIERS : null;

  return { qualifyCount, directCount, byeTeamIds };
};
