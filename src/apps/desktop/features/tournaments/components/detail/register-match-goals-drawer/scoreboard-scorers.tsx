import type { MatchPlayerOption } from '@/features/season/tournaments';
import { cn } from '@/lib';
import type { MatchGoalRow } from '@/shared/features/tournaments';

type ScoreboardScorersProps = {
  players: MatchPlayerOption[];
  rows: MatchGoalRow[];
  align: 'left' | 'right';
};

// Autor (e assistência, apagada) de cada gol embaixo do time no placar.
// Gol ainda sem autor não aparece.
export const ScoreboardScorers = ({
  players,
  rows,
  align,
}: ScoreboardScorersProps) => {
  const nameById = new Map(players.map((player) => [player.id, player.name]));
  const goals = rows
    .map((row, index) => ({
      key: `${index}-${row.scorerId}`,
      scorer: nameById.get(row.scorerId),
      assist: nameById.get(row.assistId),
    }))
    .filter((goal) => goal.scorer);

  return (
    <ul
      className={cn(
        'flex min-w-0 flex-col gap-1.5',
        align === 'right' && 'items-end text-right',
      )}
    >
      {goals.map((goal) => (
        <li
          key={goal.key}
          className={cn(
            'flex max-w-full items-baseline gap-2',
            align === 'right' && 'flex-row-reverse',
          )}
        >
          <span className={'truncate font-semibold'}>{goal.scorer}</span>
          {goal.assist && (
            <span className={'truncate text-muted-foreground'}>
              {goal.assist}
            </span>
          )}
        </li>
      ))}
    </ul>
  );
};
