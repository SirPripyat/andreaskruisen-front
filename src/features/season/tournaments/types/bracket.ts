import type { ConfrontoTeam, MatchListItem } from './tournament';

// Um lado de um confronto do chaveamento: o time, quando já se sabe quem
// ocupa a vaga, ou só o rótulo do que vai ocupá-la ("A definir", "1º da liga").
export type BracketSlotSide = {
  team: ConfrontoTeam | null;
  label: string;
};

export type BracketSlot =
  // Partida já gerada pelo back.
  | { kind: 'match'; key: string; match: MatchListItem }
  // Confronto de uma fase que o back ainda não gerou — desenhado só pra
  // mostrar o chaveamento inteiro até a final.
  | {
      kind: 'projected';
      key: string;
      home: BracketSlotSide;
      away: BracketSlotSide;
    }
  // Bye: o time avança direto pra rodada seguinte. Ocupa a vaga no
  // chaveamento (mantém o pareamento 2i/2i+1), mas não é desenhado.
  | { kind: 'bye'; key: string; side: BracketSlotSide };

export type BracketRound = {
  key: string;
  name: string;
  isFinal: boolean;
  slots: BracketSlot[];
  // Peso vertical de cada vaga (ver useTournamentBracket): a vaga i de uma
  // rodada ocupa a mesma altura que as vagas 2i e 2i+1 da anterior, o que
  // alinha cada card entre os dois que o alimentam.
  weights: number[];
};
