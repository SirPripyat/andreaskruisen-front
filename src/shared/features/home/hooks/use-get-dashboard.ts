import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '@/lib';
import { getMeDashboard } from '../api';

export const useGetDashboard = () => {
  return useQuery({
    queryKey: queryKeys.me.dashboard,
    queryFn: getMeDashboard,
  });
};
