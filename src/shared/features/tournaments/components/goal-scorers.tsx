import { SportShoeIcon, VolleyballIcon } from 'lucide-react';
import type { MatchTeamWithPlayers } from '@/features/season/tournaments';
import { cn } from '@/lib';
import type { MatchGoalRow } from '../utils';

type GoalScorersProps = {
  team: MatchTeamWithPlayers;
  rows: MatchGoalRow[];
  align: 'left' | 'right';
  className?: string;
};

// Resumo de cada gol logo abaixo do placar: autor e, se houver, a
// assistência — na ordem em que foram registrados. Compartilhado entre o
// drawer do desktop e o sheet do mobile.
export const GoalScorers = ({
  team,
  rows,
  align,
  className,
}: GoalScorersProps) => {
  const findName = (id: string) =>
    team.players.find((player) => player.id === id)?.name;

  return (
    <ul
      className={cn(
        'flex min-w-0 flex-col gap-1.5 px-2',
        align === 'right' && 'items-end text-right',
        className,
      )}
    >
      {rows.map((row, index) => {
        const scorer = row.scorerId ? findName(row.scorerId) : undefined;
        const assist = row.assistId ? findName(row.assistId) : undefined;

        return (
          <li
            // biome-ignore lint/suspicious/noArrayIndexKey: a ordem dos gols é a própria identidade da linha
            key={index}
            className={cn(
              'flex min-w-0 max-w-full flex-col',
              align === 'right' && 'items-end',
            )}
          >
            <span
              className={cn(
                'flex min-w-0 max-w-full items-center gap-1 text-xs',
                align === 'right' && 'flex-row-reverse',
                scorer ? 'font-semibold' : 'text-muted-foreground italic',
              )}
            >
              <VolleyballIcon
                aria-hidden={true}
                className={'size-3 shrink-0 text-muted-foreground'}
              />
              <span className={'truncate'}>{scorer ?? 'Sem autor'}</span>
            </span>
            {assist && (
              <span
                className={cn(
                  'flex min-w-0 max-w-full items-center gap-1 text-[11px] text-muted-foreground',
                  align === 'right' && 'flex-row-reverse',
                )}
              >
                <SportShoeIcon
                  aria-hidden={true}
                  className={'size-3 shrink-0'}
                />
                <span className={'truncate'}>{assist}</span>
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
};
