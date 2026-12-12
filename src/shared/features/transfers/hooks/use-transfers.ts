import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { queryKeys } from '@/lib';
import { listTransfers } from '../api';
import type { ListTransfersQuery } from '../types';

export const useTransfers = (query: ListTransfersQuery = {}, enabled = true) =>
  useQuery({
    queryKey: queryKeys.transfers.list(query),
    queryFn: () => listTransfers(query),
    enabled: enabled,
    placeholderData: keepPreviousData,
  });
