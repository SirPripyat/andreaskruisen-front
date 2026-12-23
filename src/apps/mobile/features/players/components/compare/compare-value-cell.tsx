import type { CompareValue } from '@/features/season/players';
import { cn } from '@/lib';
import { COMPARE_SLOT_STYLES } from '@/shared/features/players';

type CompareValueCellProps = {
  value: CompareValue;
  index: number;
  // "★" para habilidades/pé fraco; sem sufixo o valor ganha a barrinha.
  suffix?: string;
  isNatural?: boolean;
};

export const CompareValueCell = ({
  value,
  index,
  suffix,
  isNatural = false,
}: CompareValueCellProps) => {
  const slot = COMPARE_SLOT_STYLES[index];
  const hasBar = !suffix && value.value !== null;

  return (
    <td className={'border-b px-2 text-center group-last/row:border-b-0'}>
      <div className={'flex flex-col items-center gap-1'}>
        <span
          className={cn(
            'rounded-md px-1.5 py-px font-mono text-sm tabular-nums',
            value.isBest
              ? cn('font-bold text-foreground', slot.bestClass)
              : 'text-muted-foreground',
            isNatural && 'underline decoration-success underline-offset-4',
          )}
        >
          {value.value === null ? '—' : `${value.value}${suffix ?? ''}`}
        </span>
        {hasBar && (
          <span className={'h-0.75 w-10 overflow-hidden rounded-full bg-muted'}>
            <span
              className={cn(
                'block h-full',
                slot.fillClass,
                !value.isBest && 'opacity-40',
              )}
              style={{ width: `${value.value}%` }}
            />
          </span>
        )}
      </div>
    </td>
  );
};
