import { useParams } from 'react-router';
import {
  PLAYER_DETAIL_TABS,
  type PlayerDetailTab,
  usePlayer,
  usePlayerDetailTabs,
  useSimilarPlayers,
} from '@/features/season/players';
import { useBreadcrumbItems } from '@/hooks';
import { getPositionGroup } from '@/lib';

const SIMILAR_PLAYERS_LIMIT = 12;

const TAB_LABELS: Record<PlayerDetailTab, string> = {
  attributes: 'Atributos',
  positions: 'Posições',
  players: 'Semelhantes',
};

export const useDesktopPlayerDetailScreen = () => {
  const { id } = useParams<{ id: string }>();
  const { data: player, isPending, error } = usePlayer(id);
  const { tab, setTab } = usePlayerDetailTabs('attributes');

  // Sempre carregado: a contagem aparece no chip da aba.
  const { data: similar, isPending: isSimilarPending } = useSimilarPlayers(
    id,
    SIMILAR_PLAYERS_LIMIT,
  );

  const similarPlayers = similar?.results ?? [];
  const naturalPositions =
    player?.latestRating?.positionRatings.filter(({ natural }) => natural)
      .length ?? 0;
  const isGoalkeeper = !!player?.positions.some(
    ({ position }) => getPositionGroup(position) === 'GOL',
  );

  const tabs = PLAYER_DETAIL_TABS.map((value) => ({
    value,
    label: TAB_LABELS[value],
    count:
      (value === 'positions' && naturalPositions) ||
      (value === 'players' && similarPlayers.length) ||
      undefined,
  }));

  useBreadcrumbItems([{ label: player?.name ?? '' }]);

  return {
    player,
    isPending,
    error,
    isGoalkeeper,
    tabs,
    tab,
    setTab,
    similarPlayers,
    isSimilarPending,
  };
};
