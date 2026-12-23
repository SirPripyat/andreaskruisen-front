import type { CompareValue } from '@/features/season/players';
import { cn } from '@/lib';
import { COMPARE_SLOT_STYLES } from '@/shared/features/players';

type CompareValueCellProps = {
  value: CompareValue;
  index: number;
  // Marca de posição natural (aba Posições).
  isNatural?: boolean;
};

export const CompareValueCell = ({
  value,
  index,
  isNatural = false,
}: CompareValueCellProps) => {
  const slot = COMPARE_SLOT_STYLES[index];

  return (
    <td className={'border-b px-4 group-last/row:border-b-0'}>
      <div className={'flex items-center gap-2.5'}>
        <span
          className={cn(
            'min-w-8.5 rounded-md py-0.5 text-center font-mono text-sm tabular-nums',
            value.isBest
              ? cn('font-bold text-foreground', slot.bestClass)
              : 'font-medium text-muted-foreground',
          )}
        >
          {value.value ?? '—'}
        </span>
        {value.value !== null && (
          <span
            className={
              'h-1.5 max-w-20 flex-1 overflow-hidden rounded-full bg-muted'
            }
          >
            <span
              className={cn(
                'block h-full rounded-full',
                slot.fillClass,
                !value.isBest && 'opacity-40',
              )}
              style={{ width: `${value.value}%` }}
            />
          </span>
        )}
        {isNatural && (
          <span
            className={
              'shrink-0 rounded-full bg-success-surface px-2 py-0.5 font-semibold text-[11px] text-success'
            }
          >
            {'Natural'}
          </span>
        )}
      </div>
    </td>
  );
};
