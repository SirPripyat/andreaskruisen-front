import type { RecentMatchResult } from '@/features/admin/teams';
import { pluralize } from '@/lib';

// Mesmo rótulo mono em caixa alta das telas de torneio no desktop.
export const KICKER_CLASS =
  'font-mono font-semibold text-[11px] text-muted-foreground uppercase tracking-[0.12em]';

export const EMPTY_CLASS = 'py-6 text-center text-muted-foreground text-sm';

export const TABLE_HEAD_CLASS =
  'border-b px-4 py-2.5 text-left font-mono font-semibold text-[10px] text-muted-foreground uppercase tracking-[0.08em]';

export const TABLE_CELL_CLASS =
  'border-b px-4 py-3 align-middle text-[13px] group-last:border-b-0';

export const PILL_CLASS =
  'inline-flex h-6.5 shrink-0 items-center gap-1.5 rounded-full px-2.5 font-semibold text-xs';

type ResultKey = RecentMatchResult['result'];

export const RESULT_META: Record<
  ResultKey,
  { word: string; points: number; tile: string; text: string; bar: string }
> = {
  V: {
    word: 'Vitória',
    points: 3,
    tile: 'bg-success-surface text-success',
    text: 'text-success',
    bar: 'bg-success',
  },
  E: {
    word: 'Empate',
    points: 1,
    tile: 'bg-warning-surface text-warning',
    text: 'text-warning',
    bar: 'bg-warning',
  },
  D: {
    word: 'Derrota',
    points: 0,
    tile: 'bg-accent-surface text-accent',
    text: 'text-accent',
    bar: 'bg-critical',
  },
};

export const sortByPlayedAtDesc = (matches: RecentMatchResult[]) =>
  [...matches].sort(
    (a, b) => new Date(b.playedAt).getTime() - new Date(a.playedAt).getTime(),
  );

export const formatPointsGained = (points: number) => {
  if (points === 0) return '0 pts';
  return `+${points} ${pluralize(points, 'pt', 'pts')}`;
};
