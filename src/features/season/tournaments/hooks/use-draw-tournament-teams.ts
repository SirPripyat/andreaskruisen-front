import { useMutation } from '@tanstack/react-query';
import { drawTournamentTeams } from '../api';
import type { DrawTournamentTeamsPayload } from '../types';

export const useDrawTournamentTeams = () =>
  useMutation({
    mutationFn: (payload: DrawTournamentTeamsPayload) =>
      drawTournamentTeams(payload),
    meta: { errorMessage: 'Não foi possível sortear os times.' },
  });
