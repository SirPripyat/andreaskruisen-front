import { parseAsStringEnum, useQueryState } from 'nuqs';
import { useMemo } from 'react';
import { useSelectedSeason } from '@/features/admin/seasons';
import { formatNumber, pluralize } from '@/lib';
import { useSeasonPlayersScreen } from '@/shared/features/players';
import { useUserStore } from '@/stores';
import { getPlayersColumns, type PlayersView } from '../components';

export const useDesktopPlayersScreen = () => {
  const screen = useSeasonPlayersScreen();
  const { selectedSeason } = useSelectedSeason();
  const { user } = useUserStore();

  const [view, setView] = useQueryState(
    'view',
    parseAsStringEnum<PlayersView>(['list', 'cards']).withDefault('list'),
  );

  const myTeamId = user?.teamId ?? null;

  const columns = useMemo(() => getPlayersColumns(myTeamId), [myTeamId]);

  const isMine = (teamId: string) => Boolean(myTeamId) && teamId === myTeamId;

  const total = screen.data?.total;

  const kicker = [
    selectedSeason?.name && `Temporada ${selectedSeason.name}`,
    total !== undefined &&
      `${formatNumber(total)} ${
        screen.favoritesOnly
          ? pluralize(total, 'favorito', 'favoritos')
          : pluralize(total, 'jogador', 'jogadores')
      }`,
  ]
    .filter(Boolean)
    .join(' · ');

  return {
    ...screen,
    columns,
    isMine,
    kicker,
    view,
    setView,
  };
};
