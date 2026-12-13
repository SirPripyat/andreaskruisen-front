import type { ReactNode } from 'react';
import { cn } from '@/lib';

export type StatusBadgeTone =
  | 'success'
  | 'critical'
  | 'warning'
  | 'value'
  | 'accent'
  | 'info'
  | 'muted';

type StatusBadgeProps = {
  tone: StatusBadgeTone;
  children: ReactNode;
  className?: string;
};

const STATUS_BADGE_TONE_CLASSES: Record<StatusBadgeTone, string> = {
  success: 'bg-success-surface text-success',
  critical: 'bg-critical-surface text-critical',
  warning: 'bg-warning-surface text-warning',
  value: 'bg-warning-surface text-value',
  accent: 'bg-accent-surface text-accent',
  info: 'bg-info-surface text-info',
  muted: 'bg-muted text-muted-foreground',
};

export const StatusBadge = ({
  tone,
  children,
  className,
}: StatusBadgeProps) => (
  <span
    className={cn(
      'inline-flex w-fit shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 font-semibold text-xs',
      STATUS_BADGE_TONE_CLASSES[tone],
      className,
    )}
  >
    {children}
  </span>
);
