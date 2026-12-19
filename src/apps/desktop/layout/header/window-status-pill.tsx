import { Skeleton } from '@/components';
import type { NegotiationWindow } from '@/features/admin/negotiation-window';
import { cn } from '@/lib';

type WindowStatusPillProps = {
  isPending: boolean;
  openWindow?: NegotiationWindow | null;
};

export const WindowStatusPill = ({
  isPending,
  openWindow,
}: WindowStatusPillProps) => {
  if (isPending) {
    return <Skeleton className={'h-7 w-32 rounded-full'} />;
  }

  const label = openWindow
    ? `Janela #${openWindow.sequence} aberta${openWindow.feeEnabled ? '' : ' · Sem taxa'}`
    : 'Janela fechada';

  return (
    <span
      className={cn(
        'inline-flex h-7 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3 font-semibold text-xs',
        openWindow
          ? 'bg-success-surface text-success'
          : 'bg-critical-surface text-critical',
      )}
    >
      <span
        aria-hidden={true}
        className={cn(
          'size-1.5 rounded-full',
          openWindow ? 'bg-success' : 'bg-critical',
        )}
      />
      {label}
    </span>
  );
};
