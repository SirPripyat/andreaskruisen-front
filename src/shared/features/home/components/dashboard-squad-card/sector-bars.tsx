import { Progress } from '@/components/ui';
import { getOverallRatingIndicatorClassName } from '@/lib';
import { formatAverage, type SectorAverage } from '../../utils/sector-average';

type SectorBarsProps = {
  sectors: SectorAverage[];
};

export const SectorBars = ({ sectors }: SectorBarsProps) => (
  <div className={'flex flex-col gap-2.5'}>
    {sectors.map(({ sector, average }) => (
      <div key={sector} className={'flex items-center gap-2.5 text-xs'}>
        <span className={'w-8 font-mono text-muted-foreground'}>{sector}</span>
        <div className={'min-w-0 flex-1'}>
          <Progress
            value={average ?? 0}
            max={99}
            indicatorClassName={getOverallRatingIndicatorClassName(
              average ?? 0,
            )}
          />
        </div>
        <b className={'w-6 text-right tabular-nums'}>
          {formatAverage(average)}
        </b>
      </div>
    ))}
  </div>
);
