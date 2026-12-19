import {
  useSeasons,
  useSelectedSeason,
  useSelectSeason,
} from '@/features/admin/seasons';
import { useUserStore } from '@/stores';
import { useGetDashboard } from './use-get-dashboard';

export const useDashboard = () => {
  const { selectedSeason, isPending: isSeasonPending } = useSelectedSeason();
  const { data, isLoading } = useGetDashboard();
  const { data: seasons, isPending: isSeasonsPending } = useSeasons();
  const { mutate: selectSeason, isPending: isSelectingSeason } =
    useSelectSeason();

  const { user } = useUserStore();

  const firstName = user?.name.trim().split(/\s+/)[0];
  const nameText = firstName ? `Olá, ${firstName}` : 'Olá';

  const hasSeason = Boolean(selectedSeason);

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
    userName: nameText,
  };
};
