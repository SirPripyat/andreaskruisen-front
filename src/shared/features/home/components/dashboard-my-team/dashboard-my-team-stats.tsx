import type { DashboardTeam } from '../../types';
import { DashboardStatItem } from './dashboard-stat-item';

type DashboardMyTeamStatsProps = {
  campaign: DashboardTeam['campaign'];
  pointsPercentage?: number | null;
};

export const DashboardMyTeamStats = ({
  campaign,
  pointsPercentage,
}: DashboardMyTeamStatsProps) => {
  const stats = [
    { label: 'J', value: campaign.games },
    { label: 'V', value: campaign.wins },
    { label: 'E', value: campaign.draws },
    { label: 'D', value: campaign.losses },
    { label: 'GP', value: campaign.goalsFor },
    { label: 'GC', value: campaign.goalsAgainst },
  ];

  return (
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
            ? `${pointsPercentage}% de aproveitamento`
            : 'Nenhuma partida disputada'}
        </span>
      </div>

      <dl
        className={
          'grid grid-flow-col grid-rows-[auto_auto] gap-x-3.5 gap-y-0.5 text-center tabular-nums md:gap-x-5 md:text-left'
        }
      >
        {stats.map((stat) => (
          <DashboardStatItem key={stat.label} {...stat} />
        ))}
      </dl>
    </div>
  );
};
