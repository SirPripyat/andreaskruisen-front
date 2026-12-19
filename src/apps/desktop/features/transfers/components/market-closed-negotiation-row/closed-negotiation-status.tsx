import { STATUS_LABELS } from '@/features/season/negotiations';
import type { DirectedNegotiation } from '@/features/season/transfers';
import { cn, formatDateTime } from '@/lib';

type ClosedNegotiationStatusProps = {
  status: DirectedNegotiation['status'];
  resolvedAt: DirectedNegotiation['resolvedAt'];
};

export const ClosedNegotiationStatus = ({
  status,
  resolvedAt,
}: ClosedNegotiationStatusProps) => (
  <span className={'flex shrink-0 flex-col items-end gap-1'}>
    <span
      className={cn(
        'inline-flex h-6 items-center rounded-full px-2.5 font-semibold text-xs',
        status === 'ACCEPTED'
          ? 'bg-success-surface text-success'
          : 'bg-critical-surface text-critical',
      )}
    >
      {STATUS_LABELS[status]}
    </span>
    {resolvedAt && (
      <span className={'font-mono text-[11px] text-muted-foreground'}>
        {formatDateTime(resolvedAt)}
      </span>
    )}
  </span>
);
