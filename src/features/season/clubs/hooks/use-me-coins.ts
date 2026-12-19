import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '@/lib';
import { getMeCoins } from '../api';

export const useMeCoins = (enabled: boolean = true) =>
  useQuery({
    queryKey: queryKeys.me.coins,
    queryFn: getMeCoins,
    enabled,
  });
