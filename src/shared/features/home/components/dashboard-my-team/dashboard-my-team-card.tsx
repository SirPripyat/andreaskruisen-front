import { ChevronRightIcon } from 'lucide-react';
import { useNavigate } from 'react-router';
import { Button, TeamCrest } from '@/components';
import { Skeleton } from '@/components/ui';
import { cn } from '@/lib';
import type { DashboardTeam } from '../../types';
import { DashboardMyTeamStats } from './dashboard-my-team-stats';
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
  const navigate = useNavigate();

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

  return (
    <section className={cn(ROOT_CLASS, className)}>
      <div className={'flex items-center gap-3 md:gap-4'}>
        <TeamCrest
          size={'xl'}
          crestUrl={team.crestUrl}
          name={team.name}
          className={'p-1.5'}
        />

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

      <DashboardMyTeamStats
        campaign={campaign}
        pointsPercentage={team.pointsPercentage}
      />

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

        <Button variant={'link'} onClick={() => navigate(`/teams/${team.id}`)}>
          Ver time completo
          <ChevronRightIcon className={'size-3.5'} />
        </Button>
      </div>
    </section>
  );
};
