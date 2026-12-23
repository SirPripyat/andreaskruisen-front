import { TeamCrest } from '@/components';
import type {
  MatchGoal,
  MatchTeamWithPlayers,
} from '@/features/season/tournaments';
import { pluralize } from '@/lib';
import { PlayerAvatar } from './player-avatar';
import { PositionChip } from './position-chip';

type LockedGoalsColumnProps = {
  team: MatchTeamWithPlayers;
  // Todos os gols da partida; a coluna fica só com os do time.
  goals: MatchGoal[];
};

// Gols de um time na partida travada, só leitura.
export const LockedGoalsColumn = ({ team, goals }: LockedGoalsColumnProps) => {
  const playerIds = new Set(team.players.map((player) => player.id));
  const teamGoals = goals.filter((goal) => playerIds.has(goal.scorer.id));

  return (
    <ul
      aria-label={`Gols do ${team.name}`}
      className={
        'flex min-w-0 flex-col overflow-hidden rounded-[14px] border bg-background/50'
      }
    >
      <li className={'flex h-12 items-center gap-2.5 px-3.5'}>
        <TeamCrest size={'sm'} crestUrl={team.crestUrl} name={team.name} />
        <span className={'truncate font-semibold text-sm'}>{team.name}</span>
        <span
          className={'ml-auto shrink-0 font-mono text-muted-foreground text-xs'}
        >
          {`${teamGoals.length} ${pluralize(teamGoals.length, 'gol', 'gols')}`}
        </span>
      </li>
      {teamGoals.length === 0 && (
        <li
          className={'border-t px-3.5 py-3 text-[13px] text-muted-foreground'}
        >
          {'Sem gols.'}
        </li>
      )}
      {teamGoals.map((goal, index) => (
        <li
          key={goal.id}
          className={'flex items-center gap-2.5 border-t px-3.5 py-3'}
        >
          <span
            className={
              'w-6 shrink-0 font-mono font-semibold text-muted-foreground text-xs'
            }
          >
            {String(index + 1).padStart(2, '0')}
          </span>
          <PlayerAvatar player={goal.scorer} />
          <span className={'flex min-w-0 flex-1 flex-col gap-0.5'}>
            <span className={'truncate font-semibold text-sm'}>
              {goal.scorer.name}
            </span>
            {goal.assist && (
              <span className={'truncate text-muted-foreground text-xs'}>
                {goal.assist.name}
              </span>
            )}
          </span>
          <PositionChip position={goal.scorer.position} />
        </li>
      ))}
    </ul>
  );
};
