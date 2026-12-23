import type { CompareRow, CompareValue } from '@/features/season/players';
import { cn } from '@/lib';
import {
  COMPARE_SLOT_STYLES,
  CompareSlotMarker,
} from '@/shared/features/players';
import { CompareValueCell } from './compare-value-cell';

type CompareTableProps = {
  title: string;
  playerCount: number;
  // Média do grupo no cabeçalho (sem média: a letra de cada jogador).
  averages?: CompareValue[];
  rows: (CompareRow & { natural?: boolean[] })[];
  suffix?: string;
};

export const CompareTable = ({
  title,
  playerCount,
  averages,
  rows,
  suffix,
}: CompareTableProps) => (
  <div className={'overflow-hidden rounded-[14px] border bg-card'}>
    <table className={'w-full table-fixed border-collapse'}>
      <thead className={'bg-muted'}>
        <tr>
          <th
            scope={'col'}
            className={
              'h-12.5 pl-3 text-left font-display font-extrabold text-[18px] uppercase'
            }
          >
            {title}
          </th>
          {Array.from({ length: playerCount }, (_, index) => {
            const average = averages?.[index];

            return (
              <th
                key={COMPARE_SLOT_STYLES[index].letter}
                scope={'col'}
                className={'w-[19%] px-2 text-center'}
              >
                {average ? (
                  <span
                    className={cn(
                      'rounded-[7px] px-1.5 py-0.5 font-display font-extrabold text-[21px] tabular-nums leading-none',
                      average.isBest
                        ? cn(
                            'text-foreground',
                            COMPARE_SLOT_STYLES[index].bestClass,
                          )
                        : 'text-muted-foreground',
                    )}
                  >
                    {average.value ?? '—'}
                  </span>
                ) : (
                  <CompareSlotMarker index={index} size={'sm'} />
                )}
              </th>
            );
          })}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.key} className={'group/row'}>
            <th
              scope={'row'}
              className={
                'h-11 truncate border-b pl-3 text-left font-medium text-[13px] group-last/row:border-b-0'
              }
            >
              {row.label}
            </th>
            {row.values.map((value, index) => (
              <CompareValueCell
                key={COMPARE_SLOT_STYLES[index].letter}
                value={value}
                index={index}
                suffix={suffix}
                isNatural={row.natural?.[index]}
              />
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
