import type { SectorDepth, SlotDepth } from '@/features/season/team-detail';
import {
  getPositionGroup,
  getPositionGroupLabel,
  type PositionGroup,
} from '@/lib';
import { LineupDepthSlotRow } from './lineup-depth-slot-row';

// Do ataque pro gol, como se lê o campo de cima pra baixo.
const SECTOR_ORDER: PositionGroup[] = ['ATT', 'MID', 'DEF', 'GOL'];

type LineupDepthListProps = {
  slots: SlotDepth[];
  sectors: SectorDepth[];
};

// Profundidade vaga a vaga, agrupada por setor, com a média titular → 1º
// reserva de cada setor no cabeçalho.
export const LineupDepthList = ({ slots, sectors }: LineupDepthListProps) => (
  <div className={'flex flex-col gap-5'}>
    {SECTOR_ORDER.map((group) => {
      const groupSlots = slots
        .filter(
          (slot) =>
            !!slot.player && getPositionGroup(slot.depthPosition) === group,
        )
        .sort((a, b) => a.x - b.x);
      if (groupSlots.length === 0) return null;

      const sector = sectors.find((item) => item.group === group);

      return (
        <section
          key={group}
          aria-label={getPositionGroupLabel(group)}
          className={'flex flex-col gap-2'}
        >
          <h3
            className={
              'flex justify-between font-mono font-semibold text-[11px] text-muted-foreground uppercase tracking-widest'
            }
          >
            {getPositionGroupLabel(group)}
            {sector && (
              <span>
                {Math.round(sector.starterAverage)}
                {sector.reserveAverage !== null &&
                  ` → ${Math.round(sector.reserveAverage)}`}
              </span>
            )}
          </h3>
          <ul className={'flex flex-col gap-2'}>
            {groupSlots.map((slot) => (
              <LineupDepthSlotRow key={slot.key} slot={slot} />
            ))}
          </ul>
        </section>
      );
    })}
  </div>
);
