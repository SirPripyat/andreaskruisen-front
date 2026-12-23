import {
  BottomSheetBody,
  BottomSheetFooter,
  BottomSheetHeader,
} from '@/apps/mobile/components';
import { SearchInput, TeamCrest } from '@/components';
import { Button } from '@/components/ui';
import type { MvpElection } from '@/features/season/mvp-election';
import { cn } from '@/lib';
import { useMvpNominationDraft } from '@/shared/features/mvp-election';

type MvpNominationContentProps = {
  election: MvpElection;
  onClose: () => void;
};

export const MvpNominationContent = ({
  election,
  onClose,
}: MvpNominationContentProps) => {
  const draft = useMvpNominationDraft(election, {
    onSent: onClose,
    startPicking: true,
  });

  return (
    <>
      <BottomSheetHeader title={'Indicar jogador'} />
      <BottomSheetBody className={'flex flex-col gap-3.5'}>
        <SearchInput
          value={draft.query}
          onChange={draft.setQuery}
          placeholder={'Buscar jogador'}
          className={'max-w-none'}
        />
        <ul className={'flex flex-col gap-2'}>
          {draft.options.map((candidate) => {
            const isSelected = draft.selected?.id === candidate.id;
            const blockLabel = draft.blockLabelOf(candidate);
            return (
              <li key={candidate.id}>
                <Button
                  variant={'unstyled'}
                  type={'button'}
                  aria-pressed={isSelected}
                  disabled={!!blockLabel}
                  onClick={() => draft.select(candidate)}
                  className={cn(
                    'flex min-h-15 w-full items-center gap-3 rounded-xl border px-3 py-2 text-left',
                    isSelected && 'border-accent bg-accent-surface/40',
                    blockLabel && 'opacity-55',
                  )}
                >
                  <span
                    aria-hidden={true}
                    className={cn(
                      'size-4.5 shrink-0 rounded-full',
                      isSelected
                        ? 'border-[6px] border-accent'
                        : 'border-2 border-border-strong',
                    )}
                  />
                  <span className={'flex min-w-0 flex-1 flex-col gap-0.5'}>
                    <span className={'truncate font-semibold'}>
                      {candidate.player.name}
                    </span>
                    <span
                      className={
                        'flex items-center gap-1.5 truncate text-muted-foreground text-xs'
                      }
                    >
                      <TeamCrest
                        crestUrl={candidate.team.crestUrl}
                        name={candidate.team.name}
                        size={'xs'}
                      />
                      {`${candidate.player.position} · ${blockLabel ?? candidate.team.name}`}
                    </span>
                  </span>
                  <span
                    className={
                      'font-mono font-semibold text-[13px] text-muted-foreground'
                    }
                  >
                    {candidate.indexScore}
                  </span>
                </Button>
              </li>
            );
          })}
          {draft.options.length === 0 && !draft.isSearching && (
            <li
              className={'py-4 text-center text-[13px] text-muted-foreground'}
            >
              {'Nenhum jogador encontrado'}
            </li>
          )}
        </ul>
      </BottomSheetBody>
      <BottomSheetFooter>
        <Button
          type={'button'}
          size={'lg'}
          disabled={!draft.canSend}
          onClick={draft.send}
          className={'flex-1 font-semibold'}
        >
          {draft.ctaLabel}
        </Button>
      </BottomSheetFooter>
    </>
  );
};
