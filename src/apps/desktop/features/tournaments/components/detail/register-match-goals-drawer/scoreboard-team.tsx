import { TeamCrest } from '@/components';
import type { TeamSummary } from '@/features/season/tournaments';
import { cn } from '@/lib';

type ScoreboardTeamProps = {
  team: TeamSummary;
  sideLabel: string;
  align: 'left' | 'right';
};

export const ScoreboardTeam = ({
  team,
  sideLabel,
  align,
}: ScoreboardTeamProps) => (
  <div
    className={cn(
      'flex min-w-0 items-center gap-3.5',
      align === 'right' && 'flex-row-reverse text-right',
    )}
  >
    <TeamCrest
      size={'xl'}
      crestUrl={team.crestUrl}
      name={team.name}
      className={'size-14'}
    />
    <div
      className={cn(
        'flex min-w-0 flex-col gap-1',
        align === 'right' && 'items-end',
      )}
    >
      <span
        className={
          'max-w-full truncate font-display font-extrabold text-[30px] uppercase leading-[0.95]'
        }
      >
        {team.name}
      </span>
      <span className={'font-mono text-[11px] text-muted-foreground'}>
        {sideLabel}
      </span>
    </div>
  </div>
);
