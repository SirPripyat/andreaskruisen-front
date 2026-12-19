import { z } from 'zod';

export const meCoinsSchema = z.discriminatedUnion('hasTeam', [
  z.object({ hasTeam: z.literal(false) }),
  z.object({
    hasTeam: z.literal(true),
    coins: z.number(),
    couponBalance: z.number(),
  }),
]);

export type MeCoins = z.infer<typeof meCoinsSchema>;
