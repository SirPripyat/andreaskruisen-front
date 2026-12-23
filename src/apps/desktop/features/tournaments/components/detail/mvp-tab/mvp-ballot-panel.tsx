import { CheckIcon } from 'lucide-react';
import { Button } from '@/components/ui';
import {
  MVP_BALLOT_POINTS,
  MVP_POINTS_LABELS,
  MVP_RANK_LABELS,
  type MvpCandidate,
  type MvpElection,
} from '@/features/season/mvp-election';
import { cn } from '@/lib';
import type { useMvpBallotDraft } from '@/shared/features/mvp-election';

type MvpBallotPanelProps = {
  election: MvpElection;
  nominees: MvpCandidate[];
  draft: ReturnType<typeof useMvpBallotDraft>;
};

export const MvpBallotPanel = ({
  election,
  nominees,
  draft,
}: MvpBallotPanelProps) => {
  const byId = new Map(nominees.map((nominee) => [nominee.id, nominee]));

  return (
    <aside
      aria-labelledby={'mvp-ballot'}
      className={
        'flex min-w-0 flex-[1_1_320px] flex-col gap-4.5 rounded-2xl border bg-surface p-6'
      }
    >
      <div className={'flex items-center justify-between gap-2'}>
        <h3
          id={'mvp-ballot'}
          className={'font-display font-extrabold text-[22px] uppercase'}
        >
          {'Seu voto'}
        </h3>
        {!draft.isLocked && (
          <Button
            type={'button'}
            variant={'outline'}
            size={'sm'}
            onClick={draft.clear}
            className={'rounded-full text-muted-foreground'}
          >
            {'Limpar'}
          </Button>
        )}
      </div>

      {election.me.isCoach ? (
        <ol className={'flex flex-col gap-2.5'}>
          {MVP_BALLOT_POINTS.map((_points, index) => {
            const nominee = byId.get(draft.picks[index] ?? '');
            return (
              <li
                key={MVP_RANK_LABELS[index]}
                className={cn(
                  'flex min-h-11 items-center gap-3.5 rounded-xl border border-border-strong px-3.5 py-3',
                  nominee ? 'bg-surface-raised' : 'border-dashed',
                )}
              >
                <span
                  className={cn(
                    'w-10 font-display font-black text-[26px]',
                    nominee ? 'text-accent' : 'text-border-strong',
                  )}
                >
                  {MVP_RANK_LABELS[index]}
                </span>
                <span className={'flex min-w-0 flex-1 flex-col gap-0.5'}>
                  <span
                    className={cn(
                      'truncate font-semibold',
                      !nominee && 'text-muted-foreground',
                    )}
                  >
                    {nominee?.player.name ?? 'Escolha um indicado'}
                  </span>
                  <span className={'text-muted-foreground text-xs'}>
                    {nominee?.team.name ?? '—'}
                  </span>
                </span>
                <span className={'font-mono text-muted-foreground text-xs'}>
                  {MVP_POINTS_LABELS[index]}
                </span>
              </li>
            );
          })}
        </ol>
      ) : (
        <p className={'text-[13px] text-muted-foreground'}>
          {'Só os técnicos do torneio votam.'}
        </p>
      )}

      {election.me.isCoach && !draft.isConfirmed && (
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
        <>
          <div
            className={
              'flex items-center gap-2.5 rounded-xl bg-success-surface px-3.5 py-3 font-semibold text-success'
            }
          >
            <CheckIcon aria-hidden={true} className={'size-4.5'} />
            {'Voto registrado'}
          </div>
          <Button
            type={'button'}
            variant={'outline'}
            size={'lg'}
            onClick={draft.startEditing}
          >
            {'Alterar voto'}
          </Button>
        </>
      )}

      <p className={'text-muted-foreground text-xs leading-relaxed'}>
        {
          'A votação fecha quando todos votarem. Aí os votos ficam públicos e sai o Craque do Campeonato.'
        }
      </p>
    </aside>
  );
};
