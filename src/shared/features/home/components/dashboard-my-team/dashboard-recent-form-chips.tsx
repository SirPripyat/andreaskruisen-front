import { RecentFormChip } from '@/components';
import { cn } from '@/lib';
import type { DashboardRecentMatch } from '../../types';

type DashboardRecentFormChipsProps = {
  matches: DashboardRecentMatch[];
  label?: string;
  labelClassName?: string;
};

export const DashboardRecentFormChips = ({
  matches,
  label = 'Forma',
  labelClassName,
}: DashboardRecentFormChipsProps) => {
  if (matches.length === 0) return null;

  return (
    <div className={'flex items-center gap-1.5'}>
      <span
        className={cn('mr-1 text-muted-foreground text-xs', labelClassName)}
      >
        {label}
      </span>
      {matches.map((match, index) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: lastMatches é uma lista fixa, sem id, sempre substituída por completo
        <RecentFormChip key={index} result={match.result} match={match} />
      ))}
    </div>
  );
};
