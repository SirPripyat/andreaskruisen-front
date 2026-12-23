import type { RadarKey } from '@/features/season/players';
import {
  COMPARE_SLOT_STYLES,
  PlayerCompareRadar,
} from '@/shared/features/players';
import { CARD_TITLE_CLASS } from '../../utils';

type CompareRadarCardProps = {
  series: Record<RadarKey, number>[];
};

export const CompareRadarCard = ({ series }: CompareRadarCardProps) => (
  <div className={'flex flex-col gap-3 rounded-2xl border bg-card p-5'}>
    <div className={'flex items-center justify-between'}>
      <h2 className={CARD_TITLE_CLASS}>{'Radar'}</h2>
      <div className={'flex gap-3 text-muted-foreground text-xs'}>
        {series.map((_, index) => {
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
              {slot.letter}
            </span>
          );
        })}
      </div>
    </div>
    <PlayerCompareRadar series={series} className={'mx-auto max-w-95'} />
  </div>
);
