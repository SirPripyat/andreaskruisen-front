import { Slider } from '@/components/ui';
import { cn, RATING_TIER_ZONES } from '@/lib';

type RangeSliderProps = {
  min: number;
  max: number;
  minValue: string;
  maxValue: string;
  // Vazio = sem limite naquele lado; arrastar até a ponta limpa o valor.
  onChange: (minValue: string, maxValue: string) => void;
  // Pinta a trilha com as faixas de rating (overall/atributos).
  zones?: boolean;
  ticks?: number[];
  ariaLabel: string;
};

const toBound = (value: string, fallback: number) =>
  value === '' ? fallback : Number(value);

export const isRangeActive = (minValue: string, maxValue: string) =>
  minValue !== '' || maxValue !== '';

export const formatRange = (
  minValue: string,
  maxValue: string,
  min: number,
  max: number,
) =>
  isRangeActive(minValue, maxValue)
    ? `${toBound(minValue, min)} – ${toBound(maxValue, max)}`
    : null;

export const RangeSlider = ({
  min,
  max,
  minValue,
  maxValue,
  onChange,
  zones = false,
  ticks,
  ariaLabel,
}: RangeSliderProps) => (
  <div className={'flex flex-col gap-1'}>
    <Slider<[number, number]>
      aria-label={ariaLabel}
      min={min}
      max={max}
      value={[toBound(minValue, min), toBound(maxValue, max)]}
      onValueChange={([nextMin, nextMax]) =>
        onChange(
          nextMin === min ? '' : String(nextMin),
          nextMax === max ? '' : String(nextMax),
        )
      }
      zones={zones ? RATING_TIER_ZONES : undefined}
      indicatorClassName={
        zones
          ? 'bg-transparent ring-2 ring-foreground/70 ring-inset'
          : 'bg-accent'
      }
    />
    {ticks && (
      <div
        aria-hidden={true}
        className={
          'relative h-3.5 font-mono text-[11px] text-muted-foreground tabular-nums'
        }
      >
        {ticks.map((tick, index) => (
          <span
            key={tick}
            className={cn(
              'absolute',
              index > 0 && index < ticks.length - 1 && '-translate-x-1/2',
              index === ticks.length - 1 && 'right-0',
            )}
            style={
              index === ticks.length - 1
                ? undefined
                : { left: `${((tick - min) / (max - min)) * 100}%` }
            }
          >
            {tick}
          </span>
        ))}
      </div>
    )}
  </div>
);
