import { SearchIcon } from 'lucide-react';
import {
  Combobox,
  ComboboxCollection,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxGroupLabel,
  ComboboxInput,
  ComboboxInputGroup,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
} from '@/components/ui';
import {
  type PlayerCompareOption,
  type PlayerCompareOptionGroup,
  usePlayerCompareSearch,
} from '@/shared/features/players';
import { ComparePlayerOption } from './compare-player-option';

type ComparePlayerSearchProps = {
  id: string;
  reference: { id: string; name: string } | null;
  comparedIds: string[];
  onSelect: (playerId: string) => void;
  autoFocus?: boolean;
};

// Busca inline do slot vazio: semelhantes ao jogador A, favoritos e
// resultados por nome, com navegação por teclado do Combobox.
export const ComparePlayerSearch = ({
  id,
  reference,
  comparedIds,
  onSelect,
  autoFocus,
}: ComparePlayerSearchProps) => {
  const { query, setQuery, groups, isSearching } = usePlayerCompareSearch({
    reference,
    comparedIds,
  });

  return (
    <Combobox<PlayerCompareOption>
      items={groups}
      value={null}
      onValueChange={(option) => option && onSelect(option.id)}
      inputValue={query}
      onInputValueChange={setQuery}
      itemToStringLabel={(option) => option.name}
      isItemEqualToValue={(a, b) => a.id === b.id}
      filter={null}
      openOnInputClick
      defaultOpen={autoFocus}
    >
      <ComboboxInputGroup
        className={'h-11 rounded-[10px] bg-card px-3 [&_svg]:shrink-0'}
      >
        <SearchIcon
          aria-hidden={true}
          className={'size-4 text-muted-foreground'}
        />
        <ComboboxInput
          id={id}
          type={'search'}
          placeholder={'Buscar por nome'}
          autoFocus={autoFocus}
          className={'text-[15px] md:text-[15px]'}
        />
      </ComboboxInputGroup>

      <ComboboxPopup
        sideOffset={8}
        className={
          'max-h-[min(var(--available-height),26rem)] rounded-xl p-1.5'
        }
      >
        <ComboboxEmpty>
          {isSearching ? 'Buscando jogadores...' : 'Nenhum jogador encontrado.'}
        </ComboboxEmpty>
        <ComboboxList className={'gap-1.5'}>
          {(group: PlayerCompareOptionGroup) => (
            <ComboboxGroup
              key={group.value}
              items={group.items}
              className={'not-first:border-t not-first:pt-1.5'}
            >
              <ComboboxGroupLabel
                className={
                  'px-3 pt-2 pb-1.5 font-mono font-semibold text-[11px] uppercase tracking-[0.08em]'
                }
              >
                {group.label}
              </ComboboxGroupLabel>
              <ComboboxCollection>
                {(option: PlayerCompareOption) => (
                  <ComboboxItem
                    key={option.id}
                    value={option}
                    disabled={option.isCompared}
                    className={
                      'h-13 gap-3 rounded-[10px] px-3 data-disabled:opacity-55 data-highlighted:bg-muted data-highlighted:text-foreground'
                    }
                  >
                    <ComparePlayerOption option={option} />
                  </ComboboxItem>
                )}
              </ComboboxCollection>
            </ComboboxGroup>
          )}
        </ComboboxList>
      </ComboboxPopup>
    </Combobox>
  );
};
