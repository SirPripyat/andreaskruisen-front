import type { StatusBadgeTone } from '@/components';
import type { MyStandingStatus } from '@/features/season/tournaments';

export const STANDING_STATUS_META: Record<
  MyStandingStatus,
  { label: string; tone: StatusBadgeTone }
> = {
  ALIVE: { label: 'Na disputa', tone: 'success' },
  ELIMINATED: { label: 'Eliminado', tone: 'critical' },
  CHAMPION: { label: 'Campeão', tone: 'value' },
  FINISHED: { label: 'Encerrado', tone: 'muted' },
};

export const KICKER_CLASS =
  'font-mono font-semibold text-[11px] uppercase tracking-[0.12em]';
