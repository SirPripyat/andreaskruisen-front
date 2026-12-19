import { useState } from 'react';
import { TeamCrest } from '@/components';
import {
  Combobox,
  ComboboxClear,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxInputGroup,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
  ComboboxTrigger,
} from '@/components/ui';
import type { TeamWithRatings } from '@/features/admin/teams';
import { useClubs } from '@/features/season/clubs';
import { useDebouncedValue } from '@/hooks';
import { cn } from '@/lib';
import { TeamOption } from './team-option';

const PAGE_SIZE = 20;

const isSameTeam = (a: TeamWithRatings, b: TeamWithRatings) => a.id === b.id;

type TeamComboboxProps = {
  value: TeamWithRatings | null;
  onValueChange: (team: TeamWithRatings | null) => void;
  excludeTeamId?: string;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
};

export const TeamCombobox = ({
  value,
  onValueChange,
  excludeTeamId,
  placeholder = 'Buscar time...',
  disabled,
  className,
}: TeamComboboxProps) => {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebouncedValue(query, 300);
  const { data, isPending } = useClubs({
    name: debouncedQuery || undefined,
    page: 1,
    pageSize: PAGE_SIZE,
    sortBy: 'name',
    sortOrder: 'asc',
  });

  const teams = (data?.data ?? []).filter((team) => team.id !== excludeTeamId);

  return (
    <Combobox<TeamWithRatings>
      items={teams}
      value={value}
      onValueChange={onValueChange}
      onInputValueChange={setQuery}
      isItemEqualToValue={isSameTeam}
      itemToStringLabel={(team) => team.name}
      filter={null}
      disabled={disabled}
    >
      <ComboboxInputGroup className={className}>
        {value && (
          <TeamCrest
            size={'xs'}
            crestUrl={value.crestUrl}
            className={'absolute top-1/2 left-1.5 -translate-y-1/2'}
          />
        )}
        <ComboboxInput
          placeholder={placeholder}
          className={cn(value && 'pl-7')}
        />
        {!disabled && <ComboboxClear aria-label={'Limpar seleção'} />}
        <ComboboxTrigger />
      </ComboboxInputGroup>

      <ComboboxPopup>
        <ComboboxEmpty>
          {isPending ? 'Buscando times...' : 'Nenhum time encontrado.'}
        </ComboboxEmpty>
        <ComboboxList>
          {(team: TeamWithRatings) => (
            <ComboboxItem key={team.id} value={team}>
              <TeamOption team={team} />
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxPopup>
    </Combobox>
  );
};
