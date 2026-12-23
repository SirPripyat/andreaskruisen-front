import { CheckIcon } from 'lucide-react';
import { SearchInput } from '@/components';
import { Button } from '@/components/ui';
import type { MvpElection } from '@/features/season/mvp-election';
import { useMvpNominationDraft } from '@/shared/features/mvp-election';
import { MvpNominationOption } from './mvp-nomination-option';

type MvpNominationPanelProps = {
  election: MvpElection;
};

export const MvpNominationPanel = ({ election }: MvpNominationPanelProps) => {
  const draft = useMvpNominationDraft(election);

  return (
    <aside
      aria-labelledby={'mvp-nomination'}
      className={
        'flex min-w-0 flex-[1_1_340px] flex-col gap-4 rounded-2xl border bg-surface p-6'
      }
    >
      <div className={'flex flex-col gap-1'}>
        <h3
          id={'mvp-nomination'}
          className={'font-display font-extrabold text-[22px] uppercase'}
        >
          {'Sua indicação'}
        </h3>
        <p className={'text-[13px] text-muted-foreground'}>
          {election.me.isCoach
            ? 'Um jogador fora do top 5. Não vale do seu elenco.'
            : 'Só os técnicos do torneio indicam.'}
        </p>
      </div>

      {draft.sent && !draft.isPicking && (
        <>
          <div
            className={
              'flex items-center gap-2.5 rounded-xl bg-success-surface px-3.5 py-3 font-semibold text-success'
            }
          >
            <CheckIcon aria-hidden={true} className={'size-4.5'} />
            {`Você indicou ${draft.sent.player.name}`}
          </div>
          <Button
            type={'button'}
            variant={'outline'}
            size={'lg'}
            onClick={draft.startEditing}
          >
            {'Alterar indicação'}
          </Button>
        </>
      )}

      {draft.isPicking && (
        <>
          <SearchInput
            value={draft.query}
            onChange={draft.setQuery}
            placeholder={'Buscar jogador'}
            className={'max-w-none'}
          />

          {draft.options.length === 0 && !draft.isSearching ? (
            <p className={'py-3 text-center text-[13px] text-muted-foreground'}>
              {'Nenhum jogador encontrado'}
            </p>
          ) : (
            <ul
              className={
                '-mr-2 flex max-h-[420px] flex-col gap-2 overflow-y-auto pr-2'
              }
            >
              {draft.options.map((candidate) => (
                <MvpNominationOption
                  key={candidate.id}
                  candidate={candidate}
                  isSelected={draft.selected?.id === candidate.id}
                  blockLabel={draft.blockLabelOf(candidate)}
                  onSelect={draft.select}
                />
              ))}
            </ul>
          )}

          <Button
            type={'button'}
            size={'lg'}
            disabled={!draft.canSend}
            onClick={draft.send}
            className={'font-semibold'}
          >
            {draft.ctaLabel}
          </Button>
          {draft.sent && (
            <Button
              type={'button'}
              variant={'ghost'}
              onClick={draft.cancelEditing}
            >
              {'Manter indicação atual'}
            </Button>
          )}
        </>
      )}
    </aside>
  );
};
