import type { RadarKey } from '@/features/season/players';
import {
  COMPARE_SLOT_STYLES,
  PlayerCompareRadar,
} from '@/shared/features/players';
import { getSurname } from '../../utils';

type CompareRadarCardProps = {
  series: Record<RadarKey, number>[];
  names: string[];
};

export const CompareRadarCard = ({ series, names }: CompareRadarCardProps) => (
  <div className={'flex flex-col gap-2 rounded-[14px] border bg-card p-3'}>
    <PlayerCompareRadar series={series} compact className={'mx-auto'} />
    <div
      className={
        'flex flex-wrap justify-center gap-x-4 gap-y-1 text-muted-foreground text-xs'
      }
    >
      {names.map((name, index) => {
        const slot = COMPARE_SLOT_STYLES[index];

        return (
          <span key={slot.letter} className={'flex items-center gap-1.5'}>
            <svg width={18} height={6} aria-hidden={true}>
              <line
                x1={0}
                y1={3}
                x2={18}
                y2={3}
                stroke={slot.stroke}
                strokeWidth={2.5}
                strokeDasharray={slot.dash}
                strokeLinecap={'round'}
              />
            </svg>
            {getSurname(name)}
          </span>
        );
      })}
    </div>
  </div>
);
