import { TeamCrest } from '@/components';
import type { ConfrontoTeam } from '@/features/season/tournaments';
import { cn } from '@/lib';

export type MatchSideProps = {
  team: ConfrontoTeam;
  score: number | null;
  penalties: number | null;
  isWinner: boolean;
  isPlayed: boolean;
  isMine: boolean;
};

export const MatchSide = ({
  team,
  score,
  penalties,
  isWinner,
  isPlayed,
  isMine,
}: MatchSideProps) => (
  <div className={'flex items-center gap-2.5'}>
    <TeamCrest size={'sm'} crestUrl={team.crestUrl} />
    <span className={'min-w-0 flex-1 truncate text-sm'}>
      <span
        className={cn(
          isWinner ? 'font-bold' : 'font-medium',
          isMine && 'text-accent',
        )}
      >
        {team.name}
      </span>
      {team.owner && (
        <span className={'text-muted-foreground'}> · {team.owner.name}</span>
      )}
    </span>
    {penalties !== null && (
      <span
        className={'font-mono font-semibold text-[11px] text-muted-foreground'}
      >
        ({penalties})
      </span>
    )}
    <span
      className={cn(
        'w-6.5 text-right font-display font-extrabold text-[22px] leading-none tabular-nums',
        !isPlayed && 'text-border-strong',
        isPlayed && !isWinner && 'text-muted-foreground',
      )}
    >
      {isPlayed ? score : '–'}
    </span>
  </div>
);
