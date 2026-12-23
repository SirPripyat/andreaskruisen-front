import { OverallRatingBadge, TeamCrest } from '@/components';

type TradeTeamCardProps = {
  team: {
    name: string;
    crestUrl: string | null;
    formation: string | null;
    averageOverallRating: number | null;
  };
  // Segunda linha depois da formação (ex.: "seu time", "téc. Rafael").
  caption: string;
};

export const TradeTeamCard = ({ team, caption }: TradeTeamCardProps) => (
  <div className={'flex h-13 items-center gap-2.5'}>
    <TeamCrest crestUrl={team.crestUrl} name={team.name} size={'md'} />
    <span className={'flex min-w-0 flex-1 flex-col'}>
      <span className={'truncate font-semibold text-[15px]'}>{team.name}</span>
      <span className={'truncate text-muted-foreground text-xs'}>
        {`${team.formation ?? '—'} · ${caption}`}
      </span>
    </span>
    <OverallRatingBadge rating={team.averageOverallRating} />
  </div>
);
