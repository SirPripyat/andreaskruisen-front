import { LeaderAvatar } from '@/apps/mobile/components';
import type { HallOfFameLeader } from '@/features/season/tournaments';
import { cn, formatDecimal } from '@/lib';
import { HALL_OF_FAME_METRIC_CONFIG, type HallOfFameMetric } from '../utils';

type PodiumCardProps = {
  leader: HallOfFameLeader;
  rank: number;
  metric: HallOfFameMetric;
};

export const PodiumCard = ({ leader, rank, metric }: PodiumCardProps) => {
  const config = HALL_OF_FAME_METRIC_CONFIG[metric];

  return (
    <article
      className={'flex min-w-0 flex-col gap-2.5 rounded-2xl border bg-card p-3'}
    >
      <div className={'flex items-center justify-between'}>
        <LeaderAvatar leader={leader} className={'size-8.5 text-xs'} />
        <span
          className={cn(
            'inline-flex h-5.5 items-center rounded-full bg-muted px-2 font-mono font-semibold text-[11px]',
            config.tone,
          )}
        >
          {rank}
          {'º'}
        </span>
      </div>

      <div className={'flex min-w-0 flex-col'}>
        <span className={'truncate font-semibold text-sm'}>
          {leader.player.name}
        </span>
        <span
          className={'truncate font-mono text-[11px] text-muted-foreground'}
        >
          {leader.team.name}
        </span>
      </div>

      <div className={'flex items-baseline gap-1.5'}>
        <span
          className={
            'font-display font-extrabold text-3xl leading-[0.9] tabular-nums'
          }
        >
          {leader.count}
        </span>
        <span
          className={
            'truncate font-mono text-[10px] text-muted-foreground uppercase tracking-wide'
          }
        >
          {config.unit} · {formatDecimal(leader.average)}/j
        </span>
      </div>
    </article>
  );
};
