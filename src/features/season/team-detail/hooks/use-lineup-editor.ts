import {
  type DragEndEvent,
  type DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { useState } from 'react';
import { useParams } from 'react-router';
import { toast } from 'sonner';
import type { PositionCode } from '@/features/admin/players';
import { useMe } from '@/features/auth';
import {
  Formation,
  getFormationLabel,
  getOverallAtPosition,
  type RosterPlayer,
  useLineup,
  useRoster,
  useSetLineupStarter,
  useSwapLineupStarter,
  useUpdateLineupFormation,
} from '@/features/season/squads';

type DragSource = { origin: 'bench' | 'pitch'; playerId: string };
type DropTarget =
  | { type: 'bench' }
  | { type: 'slot'; playerId: string | null; position: PositionCode };

// Estado e ações da escalação do time da rota (seleção, modo de edição e o
// drag-and-drop entre campo e banco) — compartilhado pelas telas de
// escalação do desktop e do mobile, que só mudam a apresentação.
export const useLineupEditor = (managerId: string | null) => {
  const { id } = useParams<{ id: string }>();
  const { data, isPending } = useLineup(id);
  const { data: me } = useMe();

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [editMode, setEditMode] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);

  const canEditLineup = !!me && (me.role === 'ADMIN' || me.id === managerId);

  const { data: roster, isPending: isRosterPending } = useRoster(id, editMode);
  const swapStarter = useSwapLineupStarter(id);
  const setStarter = useSetLineupStarter(id);
  const updateFormation = useUpdateLineupFormation(id);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
  );

  const formationOptions = Object.values(Formation).map((formation) => ({
    value: formation,
    label: getFormationLabel(formation),
  }));

  const starters = data?.starters ?? [];

  const bench: RosterPlayer[] = editMode
    ? Object.values(roster ?? {})
        .flat()
        .filter((player) => !player.isStarter)
    : (data?.bench ?? []);
  const isBenchPending = editMode ? isRosterPending : isPending;

  const allPlayers = new Map(
    [...starters, ...bench].map((player) => [player.id, player]),
  );

  const xiAverage = starters.length
    ? starters.reduce(
        (sum, player) => sum + getOverallAtPosition(player, player.position),
        0,
      ) / starters.length
    : null;

  const toggleEditMode = () => {
    setEditMode((current) => !current);
    setSelectedId(null);
  };

  const handleSelect = (playerId: string) =>
    setSelectedId((current) => (current === playerId ? null : playerId));

  const handleDragStart = ({ active }: DragStartEvent) =>
    setActiveId(active.id as string);

  const handleDragCancel = () => setActiveId(null);

  const changeFormation = (formation: Formation) =>
    updateFormation.mutate(formation, {
      onSuccess: () => toast.success('Formação atualizada.'),
    });

  // Arrastar pro banco rebaixa; arrastar pra um slot vazio promove (ou só
  // reposiciona, se quem arrastou já era titular); arrastar pra um slot
  // ocupado troca os dois — mesma ação tanto pra reserva↔titular quanto
  // pra titular↔titular (ver SwapLineupStarterUseCase no backend).
  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    setActiveId(null);
    if (!over) return;

    const source = active.data.current as DragSource | undefined;
    const target = over.data.current as DropTarget | undefined;
    if (!source || !target) return;

    if (target.type === 'bench') {
      if (source.origin !== 'pitch') return;

      const player = allPlayers.get(source.playerId);
      setStarter.mutate(
        { playerId: source.playerId, isStarter: false },
        {
          onSuccess: () =>
            toast.success(
              player
                ? `${player.name} foi para o banco.`
                : 'Escalação atualizada.',
            ),
        },
      );
      return;
    }

    if (target.playerId === source.playerId) return;

    if (!target.playerId) {
      const player = allPlayers.get(source.playerId);
      setStarter.mutate(
        {
          playerId: source.playerId,
          isStarter: true,
          position: target.position,
        },
        {
          onSuccess: () =>
            toast.success(
              player
                ? `${player.name} agora é titular.`
                : 'Escalação atualizada.',
            ),
        },
      );
      return;
    }

    const incoming = allPlayers.get(source.playerId);
    swapStarter.mutate(
      { starterOutId: target.playerId, benchInId: source.playerId },
      {
        onSuccess: () =>
          toast.success(
            incoming
              ? `${incoming.name} agora é titular.`
              : 'Escalação atualizada.',
          ),
      },
    );
  };

  const selectedPlayer = selectedId ? allPlayers.get(selectedId) : null;
  const activePlayer = activeId
    ? allPlayers.get(activeId.replace('player:', ''))
    : null;

  const isEmpty = !isPending && !data?.formation && starters.length === 0;

  return {
    formation: data?.formation ?? null,
    isPending,
    isEmpty,
    starters,
    bench,
    isBenchPending,
    allPlayers,
    xiAverage,
    canEditLineup,
    editMode,
    toggleEditMode,
    selectedId,
    setSelectedId,
    selectedPlayer,
    handleSelect,
    sensors,
    handleDragStart,
    handleDragEnd,
    handleDragCancel,
    activePlayer,
    formationOptions,
    changeFormation,
    setStarter,
    swapStarter,
    updateFormation,
  };
};
