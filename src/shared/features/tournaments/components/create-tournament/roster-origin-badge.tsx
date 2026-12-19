import type { RosterAutoOrigin } from '@/features/season/tournaments';
import { cn } from '@/lib';

// Sorteado não leva tag — só "Melhor" é marcado.
export const ORIGIN_BADGE: Partial<
  Record<RosterAutoOrigin, { label: string; className: string }>
> = {
  best: { label: 'Melhor', className: 'bg-value/15 text-foreground' },
};

export type RosterOriginBadgeProps = {
  origin: RosterAutoOrigin | undefined;
  className?: string;
};

// Tag de origem de um time do elenco — escolhido à mão ou sorteado não
// mostra nada.
export const RosterOriginBadge = ({
  origin,
  className,
}: RosterOriginBadgeProps) => {
  const badge = origin && ORIGIN_BADGE[origin];
  if (!badge) return null;

  return (
    <span
      className={cn(
        'shrink-0 rounded px-1.5 py-0.5 font-semibold text-[10px] uppercase tracking-wide',
        badge.className,
        className,
      )}
    >
      {badge.label}
    </span>
  );
};
