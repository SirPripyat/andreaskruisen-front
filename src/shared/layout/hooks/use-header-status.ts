import { useNegotiationWindowStatus } from '@/features/admin/negotiation-window';
import { useSelectedSeason } from '@/features/admin/seasons';
import { useMeCoins } from '@/features/season/clubs';

export const useHeaderStatus = () => {
  const { selectedSeason } = useSelectedSeason();

  const hasSeason = Boolean(selectedSeason);

  const { data: windowStatus, isPending: isWindowPending } =
    useNegotiationWindowStatus(hasSeason);

  const { data: meCoins, isPending: isCoinsPending } = useMeCoins(hasSeason);

  return {
    hasSeason,
    isWindowPending,
    openWindow: windowStatus?.open,
    isCoinsPending,
    coins: meCoins?.hasTeam ? meCoins.coins : undefined,
  };
};
