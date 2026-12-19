import { HighlightPanel, Skeleton } from '@/components';
import { describeNextMatchStage } from '@/shared/features/tournaments';
import type { DashboardTeam, DashboardUpcomingMatch } from '../../types';
import { getMatchSides, getMatchVenueLabel } from '../../utils';

type DashboardNextMatchHighlightProps = {
  team?: DashboardTeam;
  match?: DashboardUpcomingMatch;
  isPending: boolean;
  className?: string;
};

export const DashboardNextMatchHighlight = ({
  team,
  match,
  isPending,
  className,
}: DashboardNextMatchHighlightProps) => {
  if (isPending || !team)
    return (
      <HighlightPanel.Root className={className}>
        <Skeleton className={'h-4 w-32 bg-white/20'} />
        <Skeleton className={'h-20 w-full bg-white/20'} />
      </HighlightPanel.Root>
    );

  if (!match)
    return (
      <HighlightPanel.Root className={className}>
        <HighlightPanel.Kicker>{'Próximo jogo'}</HighlightPanel.Kicker>
        <div className={'flex flex-1 items-center justify-center text-center'}>
          <HighlightPanel.Title>
            {'Nenhuma partida agendada'}
          </HighlightPanel.Title>
        </div>
      </HighlightPanel.Root>
    );

  const { home, away } = getMatchSides(team, match);

  return (
    <HighlightPanel.Root className={className}>
      <div className={'flex flex-col gap-1'}>
        <HighlightPanel.Kicker strong={true}>
          {`Próximo jogo · ${getMatchVenueLabel(match)}`}
        </HighlightPanel.Kicker>
        <HighlightPanel.Hint className={'truncate'}>
          {describeNextMatchStage(match)}
        </HighlightPanel.Hint>
      </div>
      <HighlightPanel.Matchup home={home} away={away} />
    </HighlightPanel.Root>
  );
};
