import {
  formatPlayerPositions,
  getSlotDepthNotes,
  RESERVES_PER_SLOT,
  type SlotDepth,
} from '@/features/season/team-detail';
import { cn, getOverallRatingIndicatorClassName } from '@/lib';
import { LineupReserveChip } from './lineup-reserve-chip';

const RESERVE_INDEXES = Array.from(
  { length: RESERVES_PER_SLOT },
  (_, index) => index,
);

type LineupDepthSlotRowProps = {
  slot: SlotDepth;
};

// Uma vaga na lista de profundidade: titular em cima, reservas imediatos
// embaixo e os avisos da vaga (improvisado, pouca opção de ofício).
export const LineupDepthSlotRow = ({ slot }: LineupDepthSlotRowProps) => {
  if (!slot.player || slot.starterOverall === null) return null;

  const notes = getSlotDepthNotes(slot);

  return (
    <li className={'flex gap-3 rounded-2xl border bg-card p-3'}>
      <span
        className={
          'w-8.5 shrink-0 pt-0.75 font-mono font-semibold text-xs tracking-[0.04em]'
        }
      >
        {slot.depthPosition}
      </span>
      <div className={'flex min-w-0 flex-1 flex-col gap-2'}>
        <div className={'flex min-w-0 items-center gap-2'}>
          <span
            className={cn(
              'grid h-5.5 min-w-6.5 shrink-0 place-items-center rounded-md px-1 font-display font-extrabold text-accent-foreground text-sm leading-none',
              getOverallRatingIndicatorClassName(slot.starterOverall),
            )}
          >
            {slot.starterOverall}
          </span>
          <span className={'min-w-0 flex-1 truncate font-semibold text-sm'}>
            {slot.player.name}
          </span>
          <span
            className={
              'shrink-0 font-mono font-semibold text-[10px] text-muted-foreground'
            }
          >
            {formatPlayerPositions(slot.player)}
          </span>
        </div>

        <div className={'grid grid-cols-2 gap-1.5'}>
          {RESERVE_INDEXES.map((index) => {
            const reserve = slot.reserves[index];

            return reserve ? (
              <LineupReserveChip
                key={reserve.player.id}
                rank={index + 1}
                reserve={reserve}
              />
            ) : (
              <span
                key={index}
                className={
                  'flex h-7.5 items-center justify-center rounded-lg border border-critical border-dashed bg-critical/10 font-semibold text-[11px] text-critical'
                }
              >
                {`Sem ${index + 1}º reserva`}
              </span>
            );
          })}
        </div>

        {notes.map((note) => (
          <p key={note} className={'text-warning text-xs leading-snug'}>
            {note}
          </p>
        ))}
      </div>
    </li>
  );
};
