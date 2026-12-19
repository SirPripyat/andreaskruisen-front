import { type GoalLeader, getLeaderRanks } from '@/features/season/tournaments';
import { cn } from '@/lib';
import { LeaderAvatar } from './leader-avatar';
import { LeaderTeamLabel } from './leader-team-label';

type LeadersTableProps = {
  // Lista completa: o ranking (com empates) é calculado sobre ela, não
  // sobre a lista filtrada.
  leaders: GoalLeader[];
  visibleLeaders: GoalLeader[];
  unit: string;
  myTeamId?: string | null;
};

export const LeadersTable = ({
  leaders,
  visibleLeaders,
  unit,
  myTeamId,
}: LeadersTableProps) => {
  const ranks = getLeaderRanks(leaders);

  return (
    <div className={'overflow-hidden rounded-2xl border'}>
      <table className={'w-full border-separate border-spacing-0'}>
        <thead>
          <tr
            className={
              '[&>th]:border-b [&>th]:bg-muted/40 [&>th]:px-4 [&>th]:py-2.5 [&>th]:font-mono [&>th]:font-semibold [&>th]:text-[10px] [&>th]:text-muted-foreground [&>th]:uppercase [&>th]:tracking-[0.08em]'
            }
          >
            <th scope={'col'} className={'w-14 text-center'}>
              {'#'}
            </th>
            <th scope={'col'} className={'text-left'}>
              {'Jogador'}
            </th>
            <th scope={'col'} className={'text-left'}>
              {'Time'}
            </th>
            <th scope={'col'} className={'w-24 text-right'}>
              {unit}
            </th>
          </tr>
        </thead>
        <tbody className={'[&>tr:last-child>*]:border-b-0'}>
          {visibleLeaders.map((leader) => {
            const rank = ranks.get(leader.player.id) ?? 0;
            const isMine = leader.team.id === myTeamId;
            const cellClass = cn(
              'border-b px-4 py-2.5 text-sm',
              isMine && 'bg-accent-surface/60',
            );

            return (
              <tr key={leader.player.id} className={'hover:bg-muted/30'}>
                <td
                  className={cn(
                    cellClass,
                    'text-center font-mono font-semibold',
                    rank === 1 ? 'text-accent' : 'text-muted-foreground',
                  )}
                >
                  {rank}
                </td>
                <th
                  scope={'row'}
                  className={cn(cellClass, 'text-left font-semibold')}
                >
                  <span className={'flex items-center gap-2.5'}>
                    <LeaderAvatar leader={leader} />
                    {leader.player.name}
                  </span>
                </th>
                <td className={cellClass}>
                  <LeaderTeamLabel leader={leader} isMine={isMine} />
                </td>
                <td
                  className={cn(cellClass, 'text-right font-bold tabular-nums')}
                >
                  {leader.count}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
