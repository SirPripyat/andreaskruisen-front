import { TrophyIcon } from 'lucide-react';
import { LeaderAvatar } from '@/apps/mobile/components';
import type { HallOfFameLeader } from '@/features/season/tournaments';
import { cn, formatDecimal } from '@/lib';
import { HALL_OF_FAME_METRIC_CONFIG, type HallOfFameMetric } from '../utils';

type ChampionCardProps = {
  leader: HallOfFameLeader;
  metric: HallOfFameMetric;
  formatLabel: string;
};

const StatLabel = ({ children }: { children: string }) => (
  <dt
    className={
      'font-mono text-[10px] text-muted-foreground uppercase tracking-wider'
    }
  >
    {children}
  </dt>
);

const STAT_VALUE_CLASS =
  'font-display font-extrabold text-[22px] leading-none tabular-nums';

export const ChampionCard = ({
  leader,
  metric,
  formatLabel,
}: ChampionCardProps) => {
  const config = HALL_OF_FAME_METRIC_CONFIG[metric];

  return (
    <article className={cn('overflow-hidden rounded-2xl border', config.card)}>
      <div className={'flex items-center gap-3.5 p-4'}>
        <div className={'relative shrink-0'}>
          <LeaderAvatar
            leader={leader}
            className={cn('size-13 border-2 text-base', config.ring)}
          />
          <span
            className={cn(
              '-right-1 -bottom-1 absolute grid size-5.5 place-items-center rounded-full text-accent-foreground ring-2 ring-card',
              config.badge,
            )}
          >
            <TrophyIcon className={'size-3'} strokeWidth={2.6} />
          </span>
        </div>

        <div className={'flex min-w-0 flex-1 flex-col gap-0.5'}>
          <span
            className={cn(
              'truncate font-mono font-semibold text-[10px] uppercase tracking-wider',
              config.tone,
            )}
          >
            {config.kicker} · {formatLabel}
          </span>
          <span
            className={
              'truncate font-display font-extrabold text-2xl uppercase leading-none'
            }
          >
            {leader.player.name}
          </span>
          <span className={'truncate font-mono text-muted-foreground text-xs'}>
            {leader.team.name}
          </span>
        </div>

        <div className={'flex shrink-0 flex-col items-end'}>
          <span
            className={cn(
              'font-display font-extrabold text-5xl leading-[0.9] tabular-nums',
              config.tone,
            )}
          >
            {leader.count}
          </span>
          <span
            className={
              'font-mono font-semibold text-[10px] text-muted-foreground uppercase tracking-wider'
            }
          >
            {config.unit}
          </span>
        </div>
      </div>

      <dl
        className={cn(
          'grid grid-cols-3 divide-x border-t bg-background/35',
          config.divider,
        )}
      >
        <div className={'flex flex-col gap-0.5 px-4 py-2.5'}>
          <StatLabel>{'Jogos'}</StatLabel>
          <dd className={STAT_VALUE_CLASS}>{leader.matchesPlayed}</dd>
        </div>
        <div className={'flex flex-col gap-0.5 px-4 py-2.5'}>
          <StatLabel>{'Média/j'}</StatLabel>
          <dd className={STAT_VALUE_CLASS}>{formatDecimal(leader.average)}</dd>
        </div>
        <div className={'flex flex-col gap-0.5 px-4 py-2.5'}>
          <StatLabel>{'Títulos'}</StatLabel>
          <dd
            className={cn(
              'flex items-center gap-1 text-value',
              STAT_VALUE_CLASS,
            )}
          >
            <TrophyIcon className={'size-3.5'} strokeWidth={2.2} />
            {leader.titles}
          </dd>
        </div>
      </dl>
    </article>
  );
};
