import type { RecentMatchResult } from '@/features/admin/teams';
import { pluralize } from '@/lib';

// Mesmas classes base do detalhe de torneio mobile (hero, faixas, rótulos).
export const CARD_CLASSES = 'overflow-hidden rounded-2xl border bg-card';

export const BAND_CLASSES =
  'flex items-center justify-between gap-2 border-t bg-background/60 px-3.5 py-2.5';

export const LABEL_CLASSES =
  'font-mono font-semibold text-[10px] text-muted-foreground uppercase tracking-wider';

export const PILL_CLASSES =
  'inline-flex h-6.5 min-w-0 items-center gap-1.5 rounded-full px-2.5 font-semibold text-xs';

export const STAT_TILE_CLASSES =
  'flex min-w-0 flex-col gap-1.5 rounded-2xl border px-3.5 py-3';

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
    bar: 'bg-accent',
  },
};

export const sortByPlayedAtDesc = (matches: RecentMatchResult[]) =>
  [...matches].sort(
    (a, b) => new Date(b.playedAt).getTime() - new Date(a.playedAt).getTime(),
  );

export const formatPoints = (points: number) =>
  `+${points} ${pluralize(points, 'pt', 'pts')}`;
