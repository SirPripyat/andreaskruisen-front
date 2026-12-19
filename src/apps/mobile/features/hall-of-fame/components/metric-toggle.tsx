import { Button } from '@/components/ui';
import { cn } from '@/lib';
import { HALL_OF_FAME_METRICS, type HallOfFameMetric } from '../utils';

type MetricToggleProps = {
  value: HallOfFameMetric;
  onChange: (value: HallOfFameMetric) => void;
};

export const MetricToggle = ({ value, onChange }: MetricToggleProps) => (
  <fieldset
    aria-label={'Métrica do ranking'}
    className={
      'm-0 grid min-w-0 grid-cols-2 gap-1 rounded-full border bg-card p-1'
    }
  >
    {HALL_OF_FAME_METRICS.map((item) => {
      const isActive = item.value === value;

      return (
        <Button
          variant={'unstyled'}
          key={item.value}
          type={'button'}
          aria-pressed={isActive}
          onClick={() => onChange(item.value)}
          className={cn(
            'h-10 rounded-full font-semibold text-sm transition-colors',
            isActive
              ? 'bg-border text-foreground'
              : 'text-muted-foreground active:bg-muted',
          )}
        >
          {item.label}
        </Button>
      );
    })}
  </fieldset>
);
