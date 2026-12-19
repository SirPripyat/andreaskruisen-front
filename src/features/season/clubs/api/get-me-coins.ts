import { api, parseResponse } from '@/lib';
import { type MeCoins, meCoinsSchema } from '../types';

export const getMeCoins = (): Promise<MeCoins> =>
  api.get('/me/coins').then(parseResponse(meCoinsSchema));
