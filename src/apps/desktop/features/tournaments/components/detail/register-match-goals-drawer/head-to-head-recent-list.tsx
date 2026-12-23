import { TeamCrest } from '@/components';
import type {
  HeadToHeadMatch,
  TeamSummary,
} from '@/features/season/tournaments';
import { cn } from '@/lib';
import { getHeadToHeadResult } from '../../../utils';

const RESULT_STYLES = {
  V: { label: 'Vitória', className: 'bg-success-surface text-success' },
  E: { label: 'Empate', className: 'bg-surface-raised text-muted-foreground' },
  D: { label: 'Derrota', className: 'bg-accent-surface text-critical' },
};

type HeadToHeadRecentListProps = {
  matches: HeadToHeadMatch[];
  homeTeam: TeamSummary;
  awayTeam: TeamSummary;
  className?: string;
};

// Últimos jogos do confronto, com o resultado do ponto de vista do
// mandante desta partida.
export const HeadToHeadRecentList = ({
  matches,
  homeTeam,
  awayTeam,
  className,
}: HeadToHeadRecentListProps) => {
  const teamById = new Map([
    [homeTeam.id, homeTeam],
    [awayTeam.id, awayTeam],
  ]);

  return (
    <ul className={cn('flex flex-col', className)}>
      <li
        className={
          'px-3 pt-2.5 pb-2 font-mono font-semibold text-[10px] text-muted-foreground uppercase tracking-[0.12em]'
        }
      >
        {'Últimos jogos'}
      </li>
      {matches.map((match) => {
        const result = RESULT_STYLES[getHeadToHeadResult(match, homeTeam.id)];
        const home = teamById.get(match.homeTeamId);
        const away = teamById.get(match.awayTeamId);
        return (
          <li
            key={match.id}
            className={
              'grid h-9.5 grid-cols-[1.375rem_auto_minmax(0,1fr)] items-center gap-2.5 border-t px-3 text-[13px]'
            }
          >
            <span
              role={'img'}
              aria-label={result.label}
              className={cn(
                'grid size-5.5 place-items-center rounded-full font-bold font-mono text-[10px]',
                result.className,
              )}
            >
              {result.label.charAt(0)}
            </span>
            <span
              className={
                'flex items-center gap-1.5 whitespace-nowrap font-mono font-semibold'
              }
            >
              <TeamCrest
                size={'xs'}
                crestUrl={home?.crestUrl}
                name={home?.name}
              />
              {`${match.homeGoals} × ${match.awayGoals}`}
              <TeamCrest
                size={'xs'}
                crestUrl={away?.crestUrl}
                name={away?.name}
              />
            </span>
            <span
              className={
                'truncate text-right text-[11px] text-muted-foreground'
              }
            >
              {`${match.tournamentName} · ${match.stageLabel}`}
            </span>
          </li>
        );
      })}
    </ul>
  );
};
