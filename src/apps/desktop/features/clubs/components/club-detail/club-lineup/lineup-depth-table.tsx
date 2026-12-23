import {
  formatDepthDrop,
  getDepthDropTextClassName,
  getSlotDrop,
  RESERVES_PER_SLOT,
  type SlotDepth,
} from '@/features/season/team-detail';
import { cn } from '@/lib';
import {
  KICKER_CLASS,
  TABLE_CELL_CLASS,
  TABLE_HEAD_CLASS,
} from '../club-detail-constants';
import { LineupDepthTablePlayer } from './lineup-depth-table-player';

const RESERVE_COLUMNS = Array.from(
  { length: RESERVES_PER_SLOT },
  (_, index) => index,
);

type LineupDepthTableProps = {
  slots: SlotDepth[];
};

// Todas as vagas lado a lado, do gol pro ataque e da esquerda pra direita:
// titular, reservas imediatos e a queda pro 1º reserva.
export const LineupDepthTable = ({ slots }: LineupDepthTableProps) => {
  const rows = slots
    .filter((slot) => slot.player)
    .sort((a, b) => b.y - a.y || a.x - b.x);

  if (rows.length === 0) return null;

  return (
    <section
      aria-labelledby={'lineup-depth-title'}
      className={'flex flex-col gap-3.5'}
    >
      <div className={'flex flex-wrap items-baseline justify-between gap-3'}>
        <h2
          id={'lineup-depth-title'}
          className={
            'font-display font-extrabold text-[28px] uppercase tracking-wide'
          }
        >
          {'Mapa de profundidade'}
        </h2>
        <span className={'text-[13px] text-muted-foreground'}>
          {
            'Overall na posição da vaga · um mesmo reserva pode cobrir mais de uma vaga'
          }
        </span>
      </div>

      <div className={'overflow-x-auto rounded-2xl border'}>
        <table
          className={'w-full min-w-[820px] border-separate border-spacing-0'}
        >
          <thead>
            <tr>
              <th scope={'col'} className={cn(TABLE_HEAD_CLASS, 'w-[10%]')}>
                {'Vaga'}
              </th>
              <th scope={'col'} className={cn(TABLE_HEAD_CLASS, 'w-[25%]')}>
                {'Titular'}
              </th>
              {RESERVE_COLUMNS.map((index) => (
                <th
                  key={index}
                  scope={'col'}
                  className={cn(TABLE_HEAD_CLASS, 'w-[25%]')}
                >
                  {`${index + 1}º reserva`}
                </th>
              ))}
              <th
                scope={'col'}
                className={cn(TABLE_HEAD_CLASS, 'w-[15%] text-right')}
              >
                {'Queda p/ 1º'}
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((slot) => {
              const first = slot.reserves[0];
              const drop = first ? getSlotDrop(slot, first.overall) : null;

              return (
                <tr key={slot.key} className={'group hover:bg-muted/40'}>
                  <th
                    scope={'row'}
                    className={cn(TABLE_CELL_CLASS, 'text-left')}
                  >
                    <span className={KICKER_CLASS}>{slot.depthPosition}</span>
                  </th>
                  <td className={TABLE_CELL_CLASS}>
                    {slot.player && slot.starterOverall !== null && (
                      <LineupDepthTablePlayer
                        player={slot.player}
                        overall={slot.starterOverall}
                      />
                    )}
                  </td>
                  {RESERVE_COLUMNS.map((index) => {
                    const reserve = slot.reserves[index];

                    return (
                      <td key={index} className={TABLE_CELL_CLASS}>
                        {reserve ? (
                          <LineupDepthTablePlayer
                            player={reserve.player}
                            overall={reserve.overall}
                            isImprovised={!reserve.isNatural}
                          />
                        ) : (
                          <span className={'font-semibold text-critical'}>
                            {'Sem reserva'}
                          </span>
                        )}
                      </td>
                    );
                  })}
                  <td className={cn(TABLE_CELL_CLASS, 'text-right')}>
                    {drop !== null && (
                      <span
                        className={cn(
                          'font-mono font-semibold',
                          getDepthDropTextClassName(drop),
                        )}
                      >
                        {formatDepthDrop(drop)}
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
};
