import {
  type ConfederationQuotasFormValues,
  QUOTA_CONFEDERATIONS,
} from '@/features/season/tournaments';
import { cn } from '@/lib';
import { QUOTA_BAR_CLASSES } from '@/shared/features/tournaments';
import type { SheetRow } from '../../../utils';

type SheetRowsProps = {
  rows: SheetRow[];
  // undefined: sem linha de cotas; null: cotas desligadas.
  quotas?: ConfederationQuotasFormValues | null;
};

export const SheetRows = ({ rows, quotas }: SheetRowsProps) => (
  <dl className={'flex flex-col'}>
    {rows.map((row) => (
      <div
        key={row.label}
        className={
          'flex items-baseline justify-between gap-3 border-t py-2.75 text-[13px]'
        }
      >
        <dt className={'text-muted-foreground'}>{row.label}</dt>
        <dd
          className={cn(
            'text-right font-mono',
            row.muted && 'text-muted-foreground',
          )}
        >
          {row.value}
        </dd>
      </div>
    ))}

    {quotas === null && (
      <div
        className={
          'flex items-baseline justify-between gap-3 border-t py-2.75 text-[13px]'
        }
      >
        <dt className={'text-muted-foreground'}>{'Cotas por região'}</dt>
        <dd className={'font-mono text-muted-foreground'}>{'desligadas'}</dd>
      </div>
    )}

    {quotas && (
      <div className={'flex flex-col gap-2 border-t py-2.75 text-[13px]'}>
        <dt className={'text-muted-foreground'}>{'Cotas por região'}</dt>
        <dd className={'flex flex-wrap gap-x-3 gap-y-1.5 font-mono text-xs'}>
          {QUOTA_CONFEDERATIONS.filter(
            (confederation) => (quotas[confederation] ?? 0) > 0,
          ).map((confederation) => (
            <span key={confederation} className={'flex items-center gap-1.5'}>
              <span
                aria-hidden={'true'}
                className={cn(
                  'size-1.5 rounded-full',
                  QUOTA_BAR_CLASSES[confederation],
                )}
              />
              {`${confederation} ${quotas[confederation]}`}
            </span>
          ))}
        </dd>
      </div>
    )}
  </dl>
);
