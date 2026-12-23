import { SectionTitle } from '@/apps/mobile/components';
import { Button, createSheetHandle } from '@/components/ui';
import type { MvpElection } from '@/features/season/mvp-election';
import type { TournamentFormat } from '@/features/season/tournaments';
import { type MvpBallotsPayload, MvpBallotsSheet } from './mvp-ballots-sheet';
import { MvpWinnerCard } from './mvp-winner-card';

const ballotsHandle = createSheetHandle<MvpBallotsPayload>();

type MvpResultStageProps = {
  election: MvpElection;
  format: TournamentFormat;
};

export const MvpResultStage = ({ election, format }: MvpResultStageProps) => {
  const { result } = election;
  if (!result) return null;

  const candidatesById = new Map(
    election.candidates.map((candidate) => [candidate.id, candidate]),
  );
  const winner = candidatesById.get(result.winnerCandidateId ?? '');
  const [winnerRow, ...rest] = result.ranking;
  const topPoints = winnerRow?.points || 1;

  return (
    <div className={'flex flex-col gap-5'}>
      {winner && winnerRow && (
        <MvpWinnerCard
          winner={winner}
          row={winnerRow}
          hallOfFameUrl={`/hall-of-fame?format=${format}`}
        />
      )}

      <section className={'flex flex-col gap-1'}>
        <SectionTitle
          title={'Classificação'}
          trailing={
            result.ballots.length > 0 && (
              <Button
                type={'button'}
                variant={'outline'}
                size={'sm'}
                onClick={() =>
                  ballotsHandle.openWithPayload({ result, candidatesById })
                }
                className={'rounded-full text-muted-foreground'}
              >
                {'Ver votos'}
              </Button>
            )
          }
        />
        <ol className={'flex flex-col'}>
          {rest.map((row, index) => (
            <li
              key={row.candidateId}
              className={'flex items-center gap-3 border-t py-2.5'}
            >
              <span
                className={
                  'w-4.5 font-display font-black text-lg text-muted-foreground'
                }
              >
                {index + 2}
              </span>
              <span className={'flex min-w-0 flex-1 flex-col gap-1.5'}>
                <span className={'flex items-center justify-between gap-2'}>
                  <span className={'truncate font-semibold'}>
                    {candidatesById.get(row.candidateId)?.player.name}
                  </span>
                  <span className={'font-mono font-semibold text-[13px]'}>
                    {`${row.points} ${row.points === 1 ? 'pt' : 'pts'}`}
                  </span>
                </span>
                <span
                  className={
                    'h-1.5 overflow-hidden rounded-full bg-surface-raised'
                  }
                >
                  <span
                    className={'block h-full rounded-full bg-accent'}
                    style={{ width: `${(row.points / topPoints) * 100}%` }}
                  />
                </span>
              </span>
            </li>
          ))}
        </ol>
      </section>

      <MvpBallotsSheet handle={ballotsHandle} />
    </div>
  );
};
