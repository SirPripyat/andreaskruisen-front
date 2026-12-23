import { CheckIcon } from 'lucide-react';
import { Button } from '@/components/ui';
import {
  getShortPlayerName,
  MVP_BALLOT_POINTS,
  MVP_RANK_LABELS,
  type MvpCandidate,
} from '@/features/season/mvp-election';
import { cn } from '@/lib';
import type { useMvpBallotDraft } from '@/shared/features/mvp-election';

type MvpBallotBoxProps = {
  nominees: MvpCandidate[];
  draft: ReturnType<typeof useMvpBallotDraft>;
};

export const MvpBallotBox = ({ nominees, draft }: MvpBallotBoxProps) => {
  const byId = new Map(nominees.map((nominee) => [nominee.id, nominee]));

  return (
    <div className={'flex flex-col gap-3 rounded-2xl border bg-surface p-4'}>
      <ol className={'grid grid-cols-3 gap-2'}>
        {MVP_BALLOT_POINTS.map((_points, index) => {
          const nominee = byId.get(draft.picks[index] ?? '');
          return (
            <li
              key={MVP_RANK_LABELS[index]}
              className={cn(
                'flex min-w-0 flex-col gap-0.5 rounded-xl border border-border-strong px-2.5 py-2',
                nominee ? 'bg-surface-raised' : 'border-dashed',
              )}
            >
              <span
                className={cn(
                  'font-display font-black',
                  nominee ? 'text-accent' : 'text-muted-foreground',
                )}
              >
                {MVP_RANK_LABELS[index]}
              </span>
              <span
                className={cn(
                  'truncate font-semibold text-xs',
                  !nominee && 'text-muted-foreground',
                )}
              >
                {nominee ? getShortPlayerName(nominee.player.name) : 'Vazio'}
              </span>
            </li>
          );
        })}
      </ol>

      {!draft.isConfirmed && (
        <Button
          type={'button'}
          size={'lg'}
          disabled={!draft.canConfirm}
          onClick={draft.confirm}
          className={'font-semibold'}
        >
          {draft.ctaLabel}
        </Button>
      )}

      {draft.isConfirmed && (
        <div className={'flex gap-2'}>
          <span
            className={
              'flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-success-surface font-semibold text-success'
            }
          >
            <CheckIcon aria-hidden={true} className={'size-4.5'} />
            {'Voto registrado'}
          </span>
          <Button
            type={'button'}
            variant={'outline'}
            size={'lg'}
            onClick={draft.startEditing}
          >
            {'Alterar'}
          </Button>
        </div>
      )}
    </div>
  );
};
