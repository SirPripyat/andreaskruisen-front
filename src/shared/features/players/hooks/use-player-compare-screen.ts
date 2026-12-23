import {
  parseAsArrayOf,
  parseAsString,
  parseAsStringEnum,
  useQueryStates,
} from 'nuqs';
import {
  buildPlayerComparison,
  MAX_COMPARED_PLAYERS,
  PLAYER_COMPARE_TABS,
  type PlayerCompareTab,
  type PlayerDetail,
  useComparedPlayers,
} from '@/features/season/players';

export const usePlayerCompareScreen = () => {
  const [{ ids, tab }, setParams] = useQueryStates({
    ids: parseAsArrayOf(parseAsString).withDefault([]),
    tab: parseAsStringEnum<PlayerCompareTab>([
      ...PLAYER_COMPARE_TABS,
    ]).withDefault('attributes'),
  });

  const playerIds = [...new Set(ids)].slice(0, MAX_COMPARED_PLAYERS);
  const queries = useComparedPlayers(playerIds);

  const pendingCount = queries.filter((query) => query.isPending).length;
  const players = queries
    .map((query) => query.data)
    .filter((player): player is PlayerDetail => !!player);
  const comparison = buildPlayerComparison(players);
  const canAdd = playerIds.length < MAX_COMPARED_PLAYERS;

  const setIds = (next: string[]) =>
    setParams({ ids: next.length > 0 ? next : null });

  const addPlayer = (id: string) => {
    if (!canAdd || playerIds.includes(id)) return;
    setIds([...playerIds, id]);
  };

  const replacePlayer = (currentId: string, nextId: string) => {
    if (playerIds.includes(nextId)) return;
    setIds(playerIds.map((id) => (id === currentId ? nextId : id)));
  };

  const removePlayer = (id: string) =>
    setIds(playerIds.filter((playerId) => playerId !== id));

  const clear = () => setIds([]);

  const setTab = (value: PlayerCompareTab) => setParams({ tab: value });

  return {
    playerIds,
    players,
    comparison,
    pendingCount,
    canAdd,
    tab,
    setTab,
    addPlayer,
    replacePlayer,
    removePlayer,
    clear,
  };
};
