import { cn } from '@/lib';
import { COMPARE_SLOT_STYLES } from '../utils';

type CompareSlotMarkerSize = 'xs' | 'sm' | 'md';

const SIZE_CLASSES: Record<CompareSlotMarkerSize, string> = {
  xs: 'size-4.5 text-[10px]',
  sm: 'size-5 text-[11px]',
  md: 'size-6 text-xs',
};

type CompareSlotMarkerProps = {
  index: number;
  size?: CompareSlotMarkerSize;
  className?: string;
};

// Bolinha com a letra da vaga (A, B, C) na cor do jogador.
export const CompareSlotMarker = ({
  index,
  size = 'md',
  className,
}: CompareSlotMarkerProps) => {
  const slot = COMPARE_SLOT_STYLES[index];

  return (
    <span
      className={cn(
        'inline-grid shrink-0 place-items-center rounded-full font-bold font-mono leading-none',
        SIZE_CLASSES[size],
        slot.markerClass,
        className,
      )}
    >
      {slot.letter}
    </span>
  );
};
