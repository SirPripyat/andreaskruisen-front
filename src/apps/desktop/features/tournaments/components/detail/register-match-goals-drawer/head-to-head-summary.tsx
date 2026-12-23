import { TeamCrest } from '@/components';
import type {
  MatchHeadToHead,
  TeamSummary,
} from '@/features/season/tournaments';
import { cn } from '@/lib';

type HeadToHeadSummaryProps = {
  headToHead: MatchHeadToHead;
  homeTeam: TeamSummary;
  awayTeam: TeamSummary;
  className?: string;
};

// Vitórias de cada lado e empates, com a barra proporcional, os gols e a
// maior goleada. Os escudos fazem as vezes da sigla do time.
export const HeadToHeadSummary = ({
  headToHead,
  homeTeam,
  awayTeam,
  className,
}: HeadToHeadSummaryProps) => {
  const { homeWins, draws, awayWins, homeGoals, awayGoals, biggestWin } =
    headToHead;
  const biggestWinTeam =
    biggestWin?.teamId === homeTeam.id ? homeTeam : awayTeam;

  return (
    <div className={cn('flex flex-col gap-3.5 p-4', className)}>
      <div className={'grid grid-cols-3 items-end'}>
        <div className={'flex flex-col items-start gap-1'}>
          <span
            className={
              'font-black font-display text-[32px] text-success leading-[0.95]'
            }
          >
            {homeWins}
          </span>
          <span
            className={
              'flex items-center gap-1 text-[11px] text-muted-foreground'
            }
          >
            {'Vitórias'}
            <TeamCrest
              size={'xs'}
              crestUrl={homeTeam.crestUrl}
              name={homeTeam.name}
            />
          </span>
        </div>
        <div className={'flex flex-col items-center gap-1'}>
          <span
            className={'font-black font-display text-[32px] leading-[0.95]'}
          >
            {draws}
          </span>
          <span className={'text-[11px] text-muted-foreground'}>
            {'Empates'}
          </span>
        </div>
        <div className={'flex flex-col items-end gap-1'}>
          <span
            className={
              'font-black font-display text-[32px] text-critical leading-[0.95]'
            }
          >
            {awayWins}
          </span>
          <span
            className={
              'flex items-center gap-1 text-[11px] text-muted-foreground'
            }
          >
            {'Vitórias'}
            <TeamCrest
              size={'xs'}
              crestUrl={awayTeam.crestUrl}
              name={awayTeam.name}
            />
          </span>
        </div>
      </div>

      <div
        role={'img'}
        aria-label={`${homeWins} vitórias do ${homeTeam.name}, ${draws} empates, ${awayWins} vitórias do ${awayTeam.name}`}
        className={'flex h-1.5 gap-0.75'}
      >
        <span
          className={'rounded-full bg-success'}
          style={{ flex: homeWins }}
        />
        <span
          className={'rounded-full bg-border-strong'}
          style={{ flex: draws }}
        />
        <span className={'rounded-full bg-accent'} style={{ flex: awayWins }} />
      </div>

      <div
        className={'flex justify-between gap-3 text-muted-foreground text-xs'}
      >
        <span>
          {'Gols '}
          <span className={'font-mono font-semibold text-foreground'}>
            {`${homeGoals} × ${awayGoals}`}
          </span>
        </span>
        {biggestWin && (
          <span className={'flex items-center gap-1.5'}>
            {'Maior goleada'}
            <TeamCrest
              size={'xs'}
              crestUrl={biggestWinTeam.crestUrl}
              name={biggestWinTeam.name}
            />
            <span className={'font-mono font-semibold text-foreground'}>
              {`${biggestWin.goalsFor} × ${biggestWin.goalsAgainst}`}
            </span>
          </span>
        )}
      </div>
    </div>
  );
};
