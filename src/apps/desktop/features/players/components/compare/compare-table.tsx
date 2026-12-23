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
  // Média do grupo no cabeçalho de cada jogador (sem média: só a letra).
  averages?: CompareValue[];
  rows: (CompareRow & { natural?: boolean[] })[];
};

export const CompareTable = ({
  title,
  playerCount,
  averages,
  rows,
}: CompareTableProps) => (
  <div className={'overflow-hidden rounded-2xl border bg-card'}>
    <table className={'w-full table-fixed border-collapse text-left'}>
      <thead className={'bg-muted'}>
        <tr>
          <th
            scope={'col'}
            className={
              'h-14 px-4 font-display font-extrabold text-[22px] uppercase tracking-[0.02em]'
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
                className={'w-[22%] px-4'}
              >
                <div className={'flex items-center gap-2'}>
                  <CompareSlotMarker index={index} />
                  {average && (
                    <span
                      className={cn(
                        'rounded-lg px-2 py-0.5 font-display font-extrabold text-2xl tabular-nums leading-none',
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
                  )}
                </div>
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
                'h-10.5 truncate border-b px-4 font-medium text-sm group-last/row:border-b-0'
              }
            >
              {row.label}
            </th>
            {row.values.map((value, index) => (
              <CompareValueCell
                key={COMPARE_SLOT_STYLES[index].letter}
                value={value}
                index={index}
                isNatural={row.natural?.[index]}
              />
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
