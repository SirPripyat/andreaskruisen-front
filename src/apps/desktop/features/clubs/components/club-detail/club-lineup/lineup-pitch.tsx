import { Skeleton } from '@/components/ui';
import {
  PITCH_DEPTH_HEIGHT,
  PITCH_HEIGHT,
  PITCH_WIDTH,
  PitchField,
  type SlotDepth,
} from '@/features/season/team-detail';
import { LineupPitchToken } from './lineup-pitch-token';

type LineupPitchProps = {
  slots: SlotDepth[];
  isPending: boolean;
  editable: boolean;
  showReserves: boolean;
  selectedId: string | null;
  onSelect: (playerId: string) => void;
};

export const LineupPitch = ({
  slots,
  isPending,
  editable,
  showReserves,
  selectedId,
  onSelect,
}: LineupPitchProps) => {
  // Os tokens se posicionam em % da altura, então esticar o campo só
  // afasta as linhas — as coordenadas de buildPitchSlots continuam valendo.
  const height = showReserves ? PITCH_DEPTH_HEIGHT : PITCH_HEIGHT;
  const aspectRatio = `${PITCH_WIDTH} / ${height}`;

  if (isPending)
    return (
      <Skeleton className={'w-full rounded-[18px]'} style={{ aspectRatio }} />
    );

  return (
    <section
      aria-label={
        showReserves
          ? 'Titulares em campo e reservas imediatos'
          : 'Titulares em campo'
      }
      className={
        'relative w-full overflow-hidden rounded-[18px] border border-[#1f3a2b] bg-[#12251b]'
      }
      style={{ aspectRatio }}
    >
      {/* Mesmo desenho (e mesmas coordenadas) que posiciona os jogadores,
          pra marcação do campo e tokens ficarem alinhados. */}
      <svg
        aria-hidden={true}
        viewBox={`0 0 ${PITCH_WIDTH} ${height}`}
        className={'absolute inset-0 size-full'}
      >
        <PitchField tone={'dark'} height={height} />
      </svg>

      {slots.map((slot, index) => (
        <LineupPitchToken
          key={slot.key}
          slot={slot}
          slotId={`slot-${index}`}
          editable={editable}
          showReserves={showReserves}
          isSelected={!!slot.player && slot.player.id === selectedId}
          onSelect={onSelect}
        />
      ))}
    </section>
  );
};
