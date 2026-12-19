import {
  describeTransferTeams,
  type Transfer,
} from '@/features/season/transfers';
import { cn, formatTime } from '@/lib';
import { TRANSFER_ORIGINS } from '@/shared/features/transfers';

type TransferOriginProps = {
  transfer: Transfer;
};

export const TransferOrigin = ({ transfer }: TransferOriginProps) => {
  const origin = TRANSFER_ORIGINS[transfer.originType];

  return (
    <div className={'flex min-w-60 flex-[0_1_340px] items-center gap-3 p-4'}>
      <span
        className={cn(
          'grid size-11 shrink-0 place-items-center rounded-xl',
          origin.tileClassName,
        )}
      >
        <origin.icon aria-hidden={true} className={'size-5'} />
      </span>
      <div className={'flex min-w-0 flex-col gap-0.75'}>
        <span className={'font-semibold text-[15px] leading-tight'}>
          {describeTransferTeams(transfer)}
        </span>
        <span className={'truncate font-mono text-muted-foreground text-xs'}>
          {`${origin.label} · ${formatTime(transfer.date)} · por ${transfer.requestedBy.name}`}
        </span>
      </div>
    </div>
  );
};
