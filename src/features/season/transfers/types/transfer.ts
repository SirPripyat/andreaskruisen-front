import { z } from 'zod';

export const transferOriginTypeSchema = z.enum(['MARKET', 'NEGOTIATION']);

export type TransferOriginType = z.infer<typeof transferOriginTypeSchema>;

// overall é o da época da troca, não o atual do jogador.
export const transferPlayerSchema = z.object({
  id: z.string(),
  name: z.string(),
  photoUrl: z.string(),
  overall: z.number(),
});

export type TransferPlayer = z.infer<typeof transferPlayerSchema>;

export const transferTeamSchema = z.object({
  id: z.string(),
  name: z.string(),
  crestUrl: z.string(),
});

const requestedBySchema = z.object({
  id: z.string(),
  name: z.string(),
});

// GET /transfers — uma entrada por transferência, com todos os jogadores de
// cada lado (uma troca 2x2 vem como 1 item com 4 jogadores). outgoingPlayers
// saíram de fromTeam para toTeam; incomingPlayers saíram de toTeam para
// fromTeam. Numa compra/venda pura de negociação direta um dos arrays vem
// vazio.
// cost é a soma líquida dos lançamentos ligados a essa transferência. Em
// trocas de mercado é o preço pago; em negociações é a soma líquida dos dois
// lados (+ taxa, quando houver) — não recalculado a partir do overall, pra não
// divergir se a fórmula de preço mudar depois.
export const transferSchema = z.object({
  transferId: z.string(),
  originType: transferOriginTypeSchema,
  outgoingPlayers: z.array(transferPlayerSchema),
  incomingPlayers: z.array(transferPlayerSchema),
  date: z.iso.datetime(),
  requestedBy: requestedBySchema,
  fromTeam: transferTeamSchema,
  toTeam: transferTeamSchema,
  cost: z.number(),
});

export type Transfer = z.infer<typeof transferSchema>;

// POST /transfers — formato diferente do GET: vem a entidade Transfer crua
// (id, não transferId) com outgoingTeam/incomingTeam em vez de
// fromTeam/toTeam.
export const createdTransferSchema = z.object({
  id: z.string(),
  originType: transferOriginTypeSchema,
  outgoingPlayers: z.array(transferPlayerSchema),
  outgoingTeam: transferTeamSchema,
  incomingPlayers: z.array(transferPlayerSchema),
  incomingTeam: transferTeamSchema,
  requestedBy: requestedBySchema,
  cost: z.number(),
});

export type CreatedTransfer = z.infer<typeof createdTransferSchema>;

// Prévia de custo de uma troca (GET /transfers/quote), com as mesmas
// validações do POST /transfers — não grava nada. feeEnabled indica janela de
// negociação aberta com taxa ligada (o custo já inclui a faixa progressiva).
export const transferQuoteSchema = z.object({
  cost: z.number(),
  balance: z.number(),
  sufficientBalance: z.boolean(),
  outgoingOverallSum: z.number(),
  incomingOverallSum: z.number(),
  couponBalance: z.number(),
  useCoupon: z.boolean(),
  feeEnabled: z.boolean(),
});

export type TransferQuote = z.infer<typeof transferQuoteSchema>;

export type TransferQuoteQuery = {
  outgoingPlayerIds: string[];
  incomingPlayerIds: string[];
  useCoupon: boolean;
};

// GET /transfers?teamId — filtra transferências que envolvem o time.
export type ListTransfersQuery = {
  teamId?: string;
};
