import { ChevronRightIcon, ShieldIcon } from 'lucide-react';
import { Link } from 'react-router';
import { Skeleton } from '@/components/ui';
import { cn } from '@/lib';
import type { DashboardTeam } from '../types';
import { DashboardRecentFormChips } from './dashboard-recent-form-chips';

type DashboardMyTeamCardProps = {
  team?: DashboardTeam;
  isPending: boolean;
  className?: string;
};

const ROOT_CLASS =
  'flex flex-col gap-5 p-5 text-foreground border border-foreground/10 md:gap-7 md:p-8';

export const DashboardMyTeamCard = ({
  team,
  isPending,
  className,
}: DashboardMyTeamCardProps) => {
  if (isPending) {
    return (
      <section className={cn(ROOT_CLASS, className)}>
        <Skeleton className={'h-12 w-48'} />
        <Skeleton className={'h-20 w-full'} />
        <Skeleton className={'h-8 w-full'} />
      </section>
    );
  }

  if (!team) return null;

  const { campaign } = team;

  const stats = [
    { label: 'J', value: campaign.games },
    { label: 'V', value: campaign.wins },
    { label: 'E', value: campaign.draws },
    { label: 'D', value: campaign.losses },
    { label: 'GP', value: campaign.goalsFor },
    { label: 'GC', value: campaign.goalsAgainst },
  ];

  return (
    <section className={cn(ROOT_CLASS, className)}>
      <div className={'flex items-center gap-3 md:gap-4'}>
        <span
          className={
            'flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-xl md:size-16 md:rounded-2xl'
          }
        >
          {team.crestUrl ? (
            <img
              src={team.crestUrl}
              alt={team.name}
              className={'size-full object-contain p-1.5'}
            />
          ) : (
            <ShieldIcon className={'size-6 text-accent'} />
          )}
        </span>

        <div className={'flex min-w-0 flex-col gap-0.5 md:gap-1'}>
          <span
            className={
              'truncate font-display text-[26px] font-extrabold uppercase leading-none md:text-[34px]'
            }
          >
            {team.name}
          </span>
          <span className={'text-muted-foreground text-xs md:text-[13px]'}>
            {team.leagueName}
            {team.formation ? ` · ${team.formation}` : ''}
          </span>
        </div>
      </div>

      <div
        className={
          'flex items-end justify-between gap-6 md:flex-wrap md:justify-start md:gap-10'
        }
      >
        <div className={'flex flex-col gap-1.5'}>
          <span
            className={
              'font-display text-[72px] font-black leading-[0.8] tabular-nums md:text-[96px]'
            }
          >
            {campaign.points}
            <span
              className={'ml-1.5 text-muted-foreground text-2xl md:text-[32px]'}
            >
              {'pts'}
            </span>
          </span>
          <span className={'text-muted-foreground text-xs md:text-[13px]'}>
            {campaign.games !== 0
              ? `${team.pointsPercentage}% de aproveitamento`
              : 'Nenhuma partida disputada'}
          </span>
        </div>

        <dl
          className={
            'grid grid-flow-col grid-rows-[auto_auto] gap-x-3.5 gap-y-0.5 text-center tabular-nums md:gap-x-5 md:text-left'
          }
        >
          {stats.map((stat) => (
            <div key={stat.label} className={'flex flex-col-reverse gap-0.5'}>
              <dd className={'font-semibold text-lg md:text-[22px]'}>
                {stat.value}
              </dd>
              <dt
                className={
                  'font-mono text-muted-foreground text-[10px] md:text-[11px]'
                }
              >
                {stat.label}
              </dt>
            </div>
          ))}
        </dl>
      </div>

      <div
        className={
          'flex flex-wrap items-center justify-between gap-3 border-t pt-4 md:pt-5'
        }
      >
        <DashboardRecentFormChips
          matches={team.lastMatches}
          label={'Últimos jogos'}
          labelClassName={'hidden text-muted-foreground md:inline'}
        />

        <Link
          to={`/clubs/${team.id}`}
          className={
            'ml-auto inline-flex min-h-11 items-center gap-1.5 font-semibold text-accent text-[13px] hover:underline'
          }
        >
          {'Ver time completo'}
          <ChevronRightIcon className={'size-3.5'} />
        </Link>
      </div>
    </section>
  );
};
