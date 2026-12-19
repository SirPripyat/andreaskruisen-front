import { TeamCrest } from '@/components';
import type { StandingWithOwner } from '@/features/season/tournaments';
import { cn } from '@/lib';

type StandingsTeamCellProps = {
  standing: StandingWithOwner;
  isMine: boolean;
};

export const StandingsTeamCell = ({
  standing,
  isMine,
}: StandingsTeamCellProps) => (
  <span className={'flex min-w-0 items-center gap-2 h-10'}>
    <TeamCrest
      size={'lg'}
      className={'p-1.5'}
      crestUrl={standing.teamCrestUrl}
      name={standing.teamName}
    />
    <span className={'flex min-w-0 flex-col text-left'}>
      <span className={'truncate font-semibold text-[13px]'}>
        {standing.teamName}
      </span>

      {(isMine || standing.owner) && (
        <span
          className={cn(
            'truncate text-[11px]',
            isMine ? 'font-semibold text-accent' : 'text-muted-foreground',
          )}
        >
          {isMine ? 'Você' : standing.owner?.name}
        </span>
      )}
    </span>
  </span>
);
