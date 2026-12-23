import {
  formatDepthDrop,
  getDepthDropTextClassName,
  type SectorDepth,
} from '@/features/season/team-detail';
import { cn, getPositionGroupLabel } from '@/lib';
import { KICKER_CLASS } from '../club-detail-constants';

const MAX_RATING = 99;

type LineupStrengthCardProps = {
  sectors: SectorDepth[];
};

// Média do overall (na posição) de cada setor: titulares × 1ºs reservas.
export const LineupStrengthCard = ({ sectors }: LineupStrengthCardProps) => {
  if (sectors.length === 0) return null;

  return (
    <section
      aria-labelledby={'lineup-strength-title'}
      className={'flex flex-col gap-3.5 rounded-2xl border p-4.5'}
    >
      <h2
        id={'lineup-strength-title'}
        className={
          'font-display font-extrabold text-xl uppercase tracking-wide'
        }
      >
        {'Força por setor'}
      </h2>
      <div className={'flex gap-4 text-muted-foreground text-xs'}>
        <span className={'inline-flex items-center gap-1.5'}>
          <span className={'h-1.5 w-3.5 rounded-full bg-foreground'} />
          {'Titulares'}
        </span>
        <span className={'inline-flex items-center gap-1.5'}>
          <span className={'h-1.5 w-3.5 rounded-full bg-muted-foreground/60'} />
          {'1ºs reservas'}
        </span>
      </div>

      {sectors.map((sector) => {
        const starter = Math.round(sector.starterAverage);
        const reserve =
          sector.reserveAverage === null
            ? null
            : Math.round(sector.reserveAverage);
        const drop = reserve === null ? null : starter - reserve;

        return (
          <div key={sector.group} className={'flex flex-col gap-1.5'}>
            <span className={'flex items-baseline justify-between'}>
              <span className={KICKER_CLASS}>
                {getPositionGroupLabel(sector.group)}
              </span>
              <span className={'text-[13px] text-muted-foreground'}>
                <span
                  className={
                    'font-display font-extrabold text-foreground text-xl tabular-nums leading-none'
                  }
                >
                  {starter}
                </span>
                {reserve !== null && ` → ${reserve} `}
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
              </span>
            </span>
            <span className={'h-1.5 overflow-hidden rounded-full bg-muted'}>
              <span
                className={'block h-full rounded-full bg-foreground'}
                style={{ width: `${(starter / MAX_RATING) * 100}%` }}
              />
            </span>
            {reserve !== null && (
              <span className={'h-1.5 overflow-hidden rounded-full bg-muted'}>
                <span
                  className={'block h-full rounded-full bg-muted-foreground/60'}
                  style={{ width: `${(reserve / MAX_RATING) * 100}%` }}
                />
              </span>
            )}
          </div>
        );
      })}
    </section>
  );
};
