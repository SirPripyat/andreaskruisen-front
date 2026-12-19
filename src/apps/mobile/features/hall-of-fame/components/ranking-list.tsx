import { TrophyIcon } from 'lucide-react';
import { LeaderAvatar } from '@/apps/mobile/components';
import type { HallOfFameLeader } from '@/features/season/tournaments';
import { cn, formatDecimal, pluralize } from '@/lib';
import { HALL_OF_FAME_METRIC_CONFIG, type HallOfFameMetric } from '../utils';

type RankingListProps = {
  leaders: HallOfFameLeader[];
  ranks: Map<string, number>;
  maxCount: number;
  metric: HallOfFameMetric;
  myTeamId?: string | null;
};

export const RankingList = ({
  leaders,
  ranks,
  maxCount,
  metric,
  myTeamId,
}: RankingListProps) => {
  const config = HALL_OF_FAME_METRIC_CONFIG[metric];

  return (
    <ol className={'overflow-hidden rounded-2xl border bg-card'}>
      {leaders.map((leader) => {
        const rank = ranks.get(leader.player.id) ?? 0;
        const isMine = leader.team.id === myTeamId;

        return (
          <li
            key={leader.player.id}
            className={cn(
              'flex items-center gap-2.5 border-b px-3.5 py-2.5 last:border-b-0',
              isMine && 'bg-accent-surface/60',
            )}
          >
            <span
              className={cn(
                'w-5.5 shrink-0 text-center font-mono font-semibold text-xs tabular-nums',
                rank <= 3 ? config.tone : 'text-muted-foreground',
              )}
            >
              {rank}
            </span>
            <LeaderAvatar leader={leader} className={'size-8 text-[11px]'} />

            <div className={'flex min-w-0 flex-1 flex-col'}>
              <span className={'flex min-w-0 items-center gap-1.5'}>
                <span className={'truncate font-semibold text-sm'}>
                  {leader.player.name}
                </span>
                {leader.titles > 0 && (
                  <span
                    role={'img'}
                    aria-label={`${leader.titles} ${pluralize(leader.titles, 'título', 'títulos')}`}
                    className={
                      'inline-flex shrink-0 items-center gap-0.5 font-mono font-semibold text-[11px] text-value'
                    }
                  >
                    <TrophyIcon className={'size-3'} strokeWidth={2.4} />
                    {leader.titles}
                  </span>
                )}
              </span>
              <span
                className={cn(
                  'truncate font-mono text-[11px] text-muted-foreground',
                  isMine && 'text-accent',
                )}
              >
                {leader.team.name} · {leader.matchesPlayed} J ·{' '}
                {formatDecimal(leader.average)}/j
              </span>
            </div>

            <div className={'flex w-13 shrink-0 flex-col items-end gap-1'}>
              <span
                className={
                  'font-display font-extrabold text-[22px] leading-none tabular-nums'
                }
              >
                {leader.count}
              </span>
              <span
                className={
                  'h-0.75 w-full overflow-hidden rounded-full bg-muted'
                }
              >
                <span
                  className={cn(
                    'block h-full rounded-full',
                    rank === 1 ? config.bar : 'bg-border-strong',
                  )}
                  style={{
                    width: `${maxCount ? (leader.count / maxCount) * 100 : 0}%`,
                  }}
                />
              </span>
            </div>
          </li>
        );
      })}
    </ol>
  );
};
