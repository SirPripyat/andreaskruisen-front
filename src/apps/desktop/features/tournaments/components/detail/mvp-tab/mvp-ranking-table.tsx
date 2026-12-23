import { TeamCrest } from '@/components';
import type { MvpCandidate, MvpResult } from '@/features/season/mvp-election';
import { cn } from '@/lib';
import { MvpPlayerAvatar } from '@/shared/features/mvp-election';

type MvpRankingTableProps = {
  result: MvpResult;
  candidatesById: Map<string, MvpCandidate>;
};

export const MvpRankingTable = ({
  result,
  candidatesById,
}: MvpRankingTableProps) => {
  const topPoints = result.ranking[0]?.points || 1;

  return (
    <section
      aria-labelledby={'mvp-ranking'}
      className={
        'flex min-w-0 flex-[999_1_640px] flex-col gap-4 rounded-2xl border bg-surface p-6'
      }
    >
      <div className={'flex flex-wrap items-baseline justify-between gap-3'}>
        <h3
          id={'mvp-ranking'}
          className={'font-display font-extrabold text-[22px] uppercase'}
        >
          {'Classificação final'}
        </h3>
        <span className={'text-[13px] text-muted-foreground'}>
          {`${result.ballots.length} técnicos · 1º 5 pts · 2º 3 pts · 3º 1 pt`}
        </span>
      </div>
      <div className={'overflow-x-auto'}>
        <table className={'w-full min-w-[600px] border-collapse'}>
          <thead>
            <tr className={'text-left text-muted-foreground text-xs'}>
              <th scope={'col'} className={'w-9 py-2.5 pr-2 font-medium'}>
                {'#'}
              </th>
              <th scope={'col'} className={'px-2 py-2.5 font-medium'}>
                {'Jogador'}
              </th>
              <th
                scope={'col'}
                className={'w-11 px-2 py-2.5 text-center font-medium'}
              >
                {'1º'}
              </th>
              <th
                scope={'col'}
                className={'w-11 px-2 py-2.5 text-center font-medium'}
              >
                {'2º'}
              </th>
              <th
                scope={'col'}
                className={'w-11 px-2 py-2.5 text-center font-medium'}
              >
                {'3º'}
              </th>
              <th scope={'col'} className={'w-[200px] px-2 py-2.5 font-medium'}>
                {'Pontos'}
              </th>
            </tr>
          </thead>
          <tbody>
            {result.ranking.map((row, index) => {
              const candidate = candidatesById.get(row.candidateId);
              if (!candidate) return null;
              const votes = [
                { rank: '1º', count: row.firstVotes },
                { rank: '2º', count: row.secondVotes },
                { rank: '3º', count: row.thirdVotes },
              ];

              return (
                <tr key={row.candidateId} className={'border-t'}>
                  <td
                    className={cn(
                      'py-3.5 pr-2 font-display font-black text-[22px]',
                      index === 0 && 'text-value',
                      index > 2 && 'text-muted-foreground',
                    )}
                  >
                    {index + 1}
                  </td>
                  <td className={'px-2 py-3.5'}>
                    <div className={'flex items-center gap-3'}>
                      <MvpPlayerAvatar
                        player={candidate.player}
                        className={'size-9'}
                      />
                      <div className={'flex min-w-0 flex-col gap-0.5'}>
                        <span className={'font-semibold'}>
                          {candidate.player.name}
                        </span>
                        <span
                          className={
                            'flex items-center gap-1.5 text-muted-foreground text-xs'
                          }
                        >
                          <TeamCrest
                            crestUrl={candidate.team.crestUrl}
                            name={candidate.team.name}
                            size={'xs'}
                          />
                          {`${candidate.team.name} · ${candidate.player.position}${candidate.nomineeSource === 'COACHES' ? ' · indicado pelos técnicos' : ''}`}
                        </span>
                      </div>
                    </div>
                  </td>
                  {votes.map(({ rank, count }) => (
                    <td
                      key={rank}
                      className={cn(
                        'px-2 py-3.5 text-center font-mono',
                        count === 0 && 'text-muted-foreground/60',
                      )}
                    >
                      {count}
                    </td>
                  ))}
                  <td className={'px-2 py-3.5'}>
                    <div className={'flex items-center gap-2.5'}>
                      <div
                        className={
                          'h-2 flex-1 overflow-hidden rounded-full bg-surface-raised'
                        }
                      >
                        <div
                          className={cn(
                            'h-full rounded-full',
                            index === 0 ? 'bg-value' : 'bg-accent',
                          )}
                          style={{
                            width: `${(row.points / topPoints) * 100}%`,
                          }}
                        />
                      </div>
                      <span
                        className={'w-7 text-right font-mono font-semibold'}
                      >
                        {row.points}
                      </span>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
};
