import { cn } from '@/lib';
import { TeamCrest } from '../team-crest';

type HighlightPanelTeamProps = {
  team: { name: string; crestUrl?: string };
  className?: string;
};

export const HighlightPanelTeam = ({
  team,
  className,
}: HighlightPanelTeamProps) => (
  <div
    className={cn(
      'flex min-w-0 flex-1 flex-col items-center gap-2 text-center',
      className,
    )}
  >
    <TeamCrest
      size={'2xl'}
      name={team.name}
      crestUrl={team.crestUrl}
      className={'p-1.5'}
    />
    <span
      className={
        'w-full truncate font-display font-extrabold text-xl uppercase leading-tight md:text-[22px]'
      }
    >
      {team.name}
    </span>
  </div>
);
