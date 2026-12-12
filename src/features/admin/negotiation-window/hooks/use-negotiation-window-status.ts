import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '@/lib';
import { getNegotiationWindow } from '../api';

export const useNegotiationWindowStatus = (enabled: boolean = true) =>
  useQuery({
    queryKey: queryKeys.negotiationWindow.status,
    queryFn: getNegotiationWindow,
    enabled,
    staleTime: 5 * 60 * 1000,
  });
