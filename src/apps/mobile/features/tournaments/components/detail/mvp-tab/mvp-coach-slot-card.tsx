import { CheckIcon, UsersIcon } from 'lucide-react';
import { Button, createSheetHandle } from '@/components/ui';
import type { MvpElection } from '@/features/season/mvp-election';
import { MvpNominationSheet } from './mvp-nomination-sheet';

const nominationHandle = createSheetHandle<MvpElection>();

type MvpCoachSlotCardProps = {
  election: MvpElection;
  slot: number;
};

export const MvpCoachSlotCard = ({ election, slot }: MvpCoachSlotCardProps) => {
  const sent = election.candidates.find(
    (candidate) => candidate.id === election.me.nominationCandidateId,
  );
  const openPicker = () => nominationHandle.openWithPayload(election);

  return (
    <section
      aria-labelledby={'mvp-coach-slot'}
      className={
        'flex flex-col gap-3 rounded-2xl border border-border-strong border-dashed p-4'
      }
    >
      <div className={'flex items-center gap-3'}>
        <span
          className={
            'grid size-10 shrink-0 place-items-center rounded-full bg-info-surface text-info'
          }
        >
          <UsersIcon aria-hidden={true} className={'size-4.5'} />
        </span>
        <span className={'flex min-w-0 flex-1 flex-col gap-0.5'}>
          <h2 id={'mvp-coach-slot'} className={'font-semibold text-[15px]'}>
            {`Vaga ${slot} · dos técnicos`}
          </h2>
          <span className={'text-muted-foreground text-xs'}>
            {'Fora do top 5 · empate: maior índice'}
          </span>
        </span>
      </div>

      {election.me.isCoach && !sent && (
        <Button
          type={'button'}
          size={'lg'}
          onClick={openPicker}
          className={'font-semibold'}
        >
          {'Indicar jogador'}
        </Button>
      )}

      {sent && (
        <div className={'flex items-center gap-2'}>
          <span
            className={
              'flex h-12 min-w-0 flex-1 items-center gap-2 overflow-hidden rounded-full bg-success-surface px-3.5 font-semibold text-success'
            }
          >
            <CheckIcon aria-hidden={true} className={'size-4.5 shrink-0'} />
            <span className={'truncate'}>{sent.player.name}</span>
          </span>
          <Button
            type={'button'}
            variant={'outline'}
            size={'lg'}
            onClick={openPicker}
          >
            {'Alterar'}
          </Button>
        </div>
      )}

      {!election.me.isCoach && (
        <p className={'text-muted-foreground text-xs'}>
          {'Só os técnicos do torneio indicam.'}
        </p>
      )}

      <MvpNominationSheet handle={nominationHandle} />
    </section>
  );
};
