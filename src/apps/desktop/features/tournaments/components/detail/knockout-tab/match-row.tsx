import { TeamCrest } from '@/components';
import type { ConfrontoTeam } from '@/features/season/tournaments';
import { cn } from '@/lib';
import { ROW_CLASS } from '../../../constants';

type MatchRowProps = {
  team: ConfrontoTeam;
  score: number | null;
  penalties: number | null;
  isWinner: boolean;
  isLoser: boolean;
  isMine: boolean;
};

export const MatchRow = ({
  team,
  score,
  penalties,
  isWinner,
  isLoser,
  isMine,
}: MatchRowProps) => (
  <span
    className={cn(
      ROW_CLASS,
      isWinner && 'font-bold',
      isLoser && 'text-muted-foreground',
    )}
  >
    <TeamCrest
      size={'md'}
      className={'p-1.5'}
      crestUrl={team.crestUrl}
      name={team.name}
    />
    <span className={cn('min-w-0 flex-1 truncate', isMine && 'text-accent')}>
      {team.name}
    </span>
    <span className={'ml-auto font-mono font-semibold tabular-nums'}>
      {score ?? '–'}
      {penalties !== null && (
        <span className={'font-medium text-muted-foreground'}>
          {` (${penalties})`}
        </span>
      )}
    </span>
  </span>
);
