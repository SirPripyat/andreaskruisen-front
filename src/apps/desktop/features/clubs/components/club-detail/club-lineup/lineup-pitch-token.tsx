import { useDraggable, useDroppable } from '@dnd-kit/core';
import { Button } from '@/components/ui';
import { getOverallAtPosition } from '@/features/season/squads';
import {
  PITCH_HEIGHT,
  PITCH_WIDTH,
  type SlotDepth,
} from '@/features/season/team-detail';
import { cn } from '@/lib';
import { LineupPlayerFace } from './lineup-player-face';
import { LineupReserveChip } from './lineup-reserve-chip';

type LineupPitchTokenProps = {
  slot: SlotDepth;
  slotId: string;
  editable: boolean;
  showReserves: boolean;
  isSelected: boolean;
  onSelect: (playerId: string) => void;
};

// Cada slot é alvo de drop (com ou sem titular); com titular e edição
// ligada também vira origem de drag. Fora da edição, clicar seleciona.
export const LineupPitchToken = ({
  slot,
  slotId,
  editable,
  showReserves,
  isSelected,
  onSelect,
}: LineupPitchTokenProps) => {
  const { player, x, y, position } = slot;

  const { setNodeRef: setDroppableRef, isOver } = useDroppable({
    id: slotId,
    data: { type: 'slot', playerId: player?.id ?? null, position },
  });

  const {
    attributes,
    listeners,
    setNodeRef: setDraggableRef,
    isDragging,
  } = useDraggable({
    id: player ? `player:${player.id}` : `${slotId}:empty`,
    data: player ? { origin: 'pitch', playerId: player.id } : undefined,
    disabled: !editable || !player,
  });

  const setNodeRef = (node: HTMLElement | null) => {
    setDroppableRef(node);
    setDraggableRef(node);
  };

  const style = {
    left: `${(x / PITCH_WIDTH) * 100}%`,
    top: `${(y / PITCH_HEIGHT) * 100}%`,
  };

  // Com os reservas embaixo, o token cresce pra baixo: ancora pelo rosto
  // (metade dos 56px dele) em vez do centro, pra ficar no ponto da vaga.
  const anchorClassName = showReserves
    ? '-translate-x-1/2 -translate-y-7'
    : '-translate-x-1/2 -translate-y-1/2';

  if (!player)
    return (
      <div
        ref={setDroppableRef}
        style={style}
        className={cn(
          'absolute flex w-28 flex-col items-center gap-1.5',
          anchorClassName,
        )}
      >
        <span
          role={'img'}
          aria-label={`Vaga livre — ${position}`}
          className={cn(
            'grid size-14 place-items-center rounded-full border-2 border-dashed font-mono font-semibold text-xs transition-colors',
            isOver
              ? 'border-accent bg-accent/15 text-accent'
              : 'border-white/40 bg-white/5 text-white/60',
          )}
        >
          {position}
        </span>
      </div>
    );

  const overall = Math.round(getOverallAtPosition(player, player.position));

  return (
    <Button
      variant={'unstyled'}
      ref={setNodeRef}
      type={'button'}
      {...listeners}
      {...attributes}
      style={style}
      onClick={() => {
        if (!editable) onSelect(player.id);
      }}
      aria-pressed={editable ? undefined : isSelected}
      aria-label={`${player.name}, ${player.position}, overall ${overall}`}
      className={cn(
        'group absolute flex w-28 flex-col items-center gap-1.5 outline-none',
        anchorClassName,
        editable ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer',
        isDragging && 'opacity-30',
      )}
    >
      <LineupPlayerFace
        name={player.name}
        photoUrl={player.photoUrl}
        overall={overall}
        ringClassName={cn(
          (isSelected || isOver) && 'border-accent',
          !isSelected && !isOver && 'group-hover:border-white/80',
        )}
      />
      <span
        className={
          'max-w-full truncate rounded-md bg-background/75 px-2 py-0.5 font-semibold text-foreground text-xs'
        }
      >
        {showReserves && (
          <span className={'mr-1 font-mono text-[10px] text-muted-foreground'}>
            {player.position}
          </span>
        )}
        {player.name}
      </span>
      {showReserves ? (
        <span className={'flex w-full flex-col gap-0.75'}>
          {slot.reserves.map((reserve, index) => (
            <LineupReserveChip
              key={reserve.player.id}
              rank={index + 1}
              reserve={reserve}
            />
          ))}
        </span>
      ) : (
        <span
          className={
            'font-mono font-semibold text-[10px] text-white/70 tracking-[0.06em]'
          }
        >
          {player.position}
        </span>
      )}
    </Button>
  );
};
