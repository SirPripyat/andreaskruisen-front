import { api } from '@/lib';
import type {
  DrawTournamentTeamsPayload,
  DrawTournamentTeamsResult,
} from '../types';

// Prévia do sorteio da criação de torneio — mesma regra do POST
// /tournaments (cotas por confederação, só times com elenco na temporada),
// mas sem criar nada: devolve só os times que completam as vagas além dos
// já escolhidos, pro usuário revisar e trocar na mão antes de criar.
export const drawTournamentTeams = (payload: DrawTournamentTeamsPayload) =>
  api
    .post<DrawTournamentTeamsResult>('/tournaments/draw-preview', payload)
    .then((res) => res.data);
