import { cn } from '@/lib';
import { formatAverage, type SectorAverage } from '../../utils/sector-average';

type SectorTilesProps = {
  sectors: SectorAverage[];
};

const getStrongestSector = (sectors: SectorAverage[]) =>
  sectors.reduce<SectorAverage | null>(
    (best, current) =>
      (current.average ?? -1) > (best?.average ?? -1) ? current : best,
    null,
  )?.sector;

export const SectorTiles = ({ sectors }: SectorTilesProps) => {
  const strongest = getStrongestSector(sectors);

  return (
    <div className={'grid grid-cols-4 gap-2 text-center'}>
      {sectors.map(({ sector, average }) => (
        <div
          key={sector}
          className={cn(
            'flex flex-col gap-0.5 rounded-lg py-2.5',
            sector === strongest
              ? 'bg-accent-surface text-accent-hover'
              : 'bg-background',
          )}
        >
          <span
            className={cn(
              'font-mono text-[10px]',
              sector !== strongest && 'text-muted-foreground',
            )}
          >
            {sector}
          </span>
          <span
            className={'font-display font-extrabold text-[26px] leading-none'}
          >
            {formatAverage(average)}
          </span>
        </div>
      ))}
    </div>
  );
};
