import { ChevronRightIcon, TrophyIcon } from 'lucide-react';
import { Link } from 'react-router';
import { Button } from '@/components/ui';
import { HALL_OF_FAME_METRIC_CONFIG, type HallOfFameMetric } from '../utils';

type HallOfFameEmptyStateProps = {
  metric: HallOfFameMetric;
  formatLabel: string;
};

export const HallOfFameEmptyState = ({
  metric,
  formatLabel,
}: HallOfFameEmptyStateProps) => (
  <div
    className={
      'flex flex-col items-center gap-4 rounded-3xl border-[1.5px] border-border-strong border-dashed bg-card px-6 py-8 text-center'
    }
  >
    <div
      className={
        'grid size-22 place-items-center rounded-full bg-warning-surface text-value'
      }
    >
      <TrophyIcon className={'size-11'} strokeWidth={1.5} />
    </div>

    <h2
      className={'font-display font-extrabold text-3xl uppercase leading-none'}
    >
      {'Hall ainda vazio'}
    </h2>
    <p className={'text-[15px] text-muted-foreground leading-normal'}>
      {`${HALL_OF_FAME_METRIC_CONFIG[metric].empty} em torneios de ${formatLabel.toLowerCase()} nesta temporada. O ranking aparece assim que a primeira partida for registrada.`}
    </p>

    <Button render={<Link to={'/tournaments'} />}>
      {'Ver torneios'}
      <ChevronRightIcon />
    </Button>
  </div>
);
