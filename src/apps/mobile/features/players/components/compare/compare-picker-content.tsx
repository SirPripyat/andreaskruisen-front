import {
  BottomSheetBody,
  BottomSheetFooter,
  BottomSheetHeader,
} from '@/apps/mobile/components';
import { SearchInput } from '@/components';
import { Button } from '@/components/ui';
import { usePlayerCompareSearch } from '@/shared/features/players';
import { ComparePickerOption } from './compare-picker-option';

type ComparePickerContentProps = {
  replaceId: string | null;
  reference: { id: string; name: string } | null;
  comparedIds: string[];
  onSelect: (playerId: string) => void;
  onRemove: (playerId: string) => void;
};

export const ComparePickerContent = ({
  replaceId,
  reference,
  comparedIds,
  onSelect,
  onRemove,
}: ComparePickerContentProps) => {
  const { query, setQuery, groups, isSearching } = usePlayerCompareSearch({
    reference,
    comparedIds,
  });

  return (
    <>
      <BottomSheetHeader
        title={replaceId ? 'Trocar jogador' : 'Adicionar jogador'}
      />

      <div className={'px-4 pt-3 pb-1'}>
        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder={'Buscar por nome'}
          className={'max-w-none [&_input]:h-11 [&_input]:text-[15px]'}
        />
      </div>

      <BottomSheetBody className={'px-0'}>
        {groups.length === 0 ? (
          <p className={'py-8 text-center text-muted-foreground text-sm'}>
            {isSearching
              ? 'Buscando jogadores...'
              : 'Nenhum jogador encontrado.'}
          </p>
        ) : (
          groups.map((group) => (
            <section
              key={group.value}
              aria-label={group.label}
              className={'not-first:mt-1.5 not-first:border-t'}
            >
              <h3
                className={
                  'px-4 pt-3.5 pb-1 font-mono font-semibold text-[10px] text-muted-foreground uppercase tracking-[0.08em]'
                }
              >
                {group.label}
              </h3>
              {group.items.map((option) => (
                <ComparePickerOption
                  key={option.id}
                  option={option}
                  onSelect={() => onSelect(option.id)}
                />
              ))}
            </section>
          ))
        )}
      </BottomSheetBody>

      {replaceId && (
        <BottomSheetFooter>
          <Button
            variant={'destructive'}
            type={'button'}
            onClick={() => onRemove(replaceId)}
            className={'h-12 flex-1 font-semibold text-[15px]'}
          >
            {'Remover da comparação'}
          </Button>
        </BottomSheetFooter>
      )}
    </>
  );
};
