import { Skeleton } from '@/components/ui';
import type { Formation, RosterPlayer } from '@/features/season/squads';
import {
  buildPitchSlots,
  PITCH_HEIGHT,
  PITCH_WIDTH,
  PitchField,
} from '@/features/season/team-detail';
import { LineupPitchToken } from './lineup-pitch-token';

type LineupPitchProps = {
  starters: RosterPlayer[];
  formation: Formation | null;
  isPending: boolean;
  editable: boolean;
  selectedId: string | null;
  onSelect: (playerId: string) => void;
};

export const LineupPitch = ({
  starters,
  formation,
  isPending,
  editable,
  selectedId,
  onSelect,
}: LineupPitchProps) => {
  const aspectRatio = `${PITCH_WIDTH} / ${PITCH_HEIGHT}`;

  if (isPending)
    return (
      <Skeleton className={'w-full rounded-[18px]'} style={{ aspectRatio }} />
    );

  const slots = buildPitchSlots(starters, formation);

  return (
    <section
      aria-label={'Titulares em campo'}
      className={
        'relative w-full overflow-hidden rounded-[18px] border border-[#1f3a2b] bg-[#12251b]'
      }
      style={{ aspectRatio }}
    >
      {/* Mesmo desenho (e mesmas coordenadas) que posiciona os jogadores,
          pra marcação do campo e tokens ficarem alinhados. */}
      <svg
        aria-hidden={true}
        viewBox={`0 0 ${PITCH_WIDTH} ${PITCH_HEIGHT}`}
        className={'absolute inset-0 size-full'}
      >
        <PitchField tone={'dark'} />
      </svg>

      {slots.map((slot, index) => (
        <LineupPitchToken
          key={slot.player?.id ?? `empty-${index}`}
          slot={slot}
          slotId={`slot-${index}`}
          editable={editable}
          isSelected={!!slot.player && slot.player.id === selectedId}
          onSelect={onSelect}
        />
      ))}
    </section>
  );
};
