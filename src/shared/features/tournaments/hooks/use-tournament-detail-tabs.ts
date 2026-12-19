import { parseAsStringEnum, useQueryStates } from 'nuqs';
import {
  TOURNAMENT_DETAIL_TABS,
  type TournamentDetailTab,
} from '@/features/season/tournaments';

export const useTournamentDetailTabs = (defaultTab: TournamentDetailTab) => {
  const [{ tab }, setFilters] = useQueryStates({
    tab: parseAsStringEnum<TournamentDetailTab>([
      ...TOURNAMENT_DETAIL_TABS,
    ]).withDefault(defaultTab),
  });

  const setTab = (value: TournamentDetailTab) => setFilters({ tab: value });

  return { tab, setTab };
};
