import {
  getShortPlayerName,
  MVP_RANK_LABELS,
  type MvpCandidate,
  type MvpResult,
} from '@/features/season/mvp-election';
import { cn, getInitials } from '@/lib';

type MvpBallotsListProps = {
  result: MvpResult;
  candidatesById: Map<string, MvpCandidate>;
};

export const MvpBallotsList = ({
  result,
  candidatesById,
}: MvpBallotsListProps) => (
  <aside
    aria-labelledby={'mvp-ballots'}
    className={
      'flex min-w-0 flex-[1_1_340px] flex-col gap-4 rounded-2xl border bg-surface p-6'
    }
  >
    <h3
      id={'mvp-ballots'}
      className={'font-display font-extrabold text-[22px] uppercase'}
    >
      {'Como cada técnico votou'}
    </h3>
    <ul className={'flex flex-col'}>
      {result.ballots.map((ballot) => (
        <li
          key={ballot.user.id}
          className={'flex items-center gap-3 border-t py-3'}
        >
          <span
            className={
              'grid size-8 shrink-0 place-items-center rounded-full bg-surface-raised font-semibold text-[11px]'
            }
          >
            {getInitials(ballot.user.name)}
          </span>
          <div className={'flex min-w-0 flex-1 flex-col gap-1'}>
            <span className={'font-semibold'}>{ballot.user.name}</span>
            <span
              className={'flex flex-wrap gap-2.5 text-muted-foreground text-xs'}
            >
              {ballot.candidateIds.map((candidateId, index) => (
                <span key={candidateId}>
                  <strong
                    className={cn(
                      'font-semibold',
                      index === 0 ? 'text-value' : 'text-foreground',
                    )}
                  >
                    {MVP_RANK_LABELS[index]}
                  </strong>{' '}
                  {getShortPlayerName(
                    candidatesById.get(candidateId)?.player.name ?? '—',
                  )}
                </span>
              ))}
            </span>
          </div>
        </li>
      ))}
    </ul>
  </aside>
);
