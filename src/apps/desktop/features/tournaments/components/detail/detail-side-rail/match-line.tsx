import { TeamCrest } from '@/components';
import type { MatchListItem } from '@/features/season/tournaments';
import { cn } from '@/lib';

type MatchLineProps = {
  match: MatchListItem;
  tag?: string;
  isMine: boolean;
};

export const MatchLine = ({ match, tag, isMine }: MatchLineProps) => {
  const isPlayed = match.homeScore !== null;

  return (
    <li
      className={cn(
        'flex min-h-11 items-center gap-2 border-b px-3.5 py-2.5 font-semibold text-[13px] last:border-b-0',
        isMine &&
          'bg-accent-surface/70 shadow-[inset_3px_0_0_var(--color-accent)]',
      )}
    >
      {tag && (
        <span
          className={'w-5 shrink-0 font-mono text-[11px] text-muted-foreground'}
        >
          {tag}
        </span>
      )}
      <span className={'flex min-w-0 flex-1 items-center justify-end gap-2'}>
        <span className={'truncate'}>{match.homeTeam.name}</span>
        <TeamCrest
          size={'md'}
          className={'p-1.5'}
          crestUrl={match.homeTeam.crestUrl}
          name={match.homeTeam.name}
        />
      </span>
      <span
        className={cn(
          'w-11 shrink-0 text-center font-mono text-xs',
          !isPlayed && 'text-muted-foreground',
        )}
      >
        {isPlayed ? `${match.homeScore} – ${match.awayScore}` : '×'}
      </span>
      <span className={'flex min-w-0 flex-1 items-center gap-2'}>
        {match.awayTeam && (
          <TeamCrest
            size={'md'}
            className={'p-1.5'}
            crestUrl={match.awayTeam.crestUrl}
            name={match.awayTeam.name}
          />
        )}
        <span className={'truncate'}>{match.awayTeam?.name}</span>
      </span>
    </li>
  );
};
