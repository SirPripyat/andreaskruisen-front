import { useNegotiationWindowStatus } from '@/features/admin/negotiation-window';
import {
  useSeasons,
  useSelectedSeason,
  useSelectSeason,
} from '@/features/admin/seasons';
import { useGetDashboard } from './use-get-dashboard';

export const useDashboard = () => {
  const { selectedSeason, isPending: isSeasonPending } = useSelectedSeason();

  const hasSeason = Boolean(selectedSeason);

  const { data, isLoading } = useGetDashboard();

  const { data: seasons, isPending: isSeasonsPending } = useSeasons();
  const { mutate: selectSeason, isPending: isSelectingSeason } =
    useSelectSeason();

  const { data: windowStatus, isLoading: isWindowStatusPending } =
    useNegotiationWindowStatus(hasSeason);

  return {
    season: {
      isSelected: hasSeason,
      data: seasons ?? [],
      isLoading: isSeasonPending || isSeasonsPending,
      onSelect: selectSeason,
      isSelecting: isSelectingSeason,
    },
    dashboard: {
      data,
      isLoading,
    },
    windowStatus,
    isWindowStatusPending,
  };
};
