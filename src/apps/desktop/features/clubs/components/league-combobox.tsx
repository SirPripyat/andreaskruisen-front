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
import { type League, LeagueCell } from '@/features/admin/leagues';
import { cn } from '@/lib';

const isSameLeague = (a: League, b: League) => a.id === b.id;

type LeagueComboboxProps = {
  leagues: League[];
  value: League | null;
  onValueChange: (league: League | null) => void;
  className?: string;
};

export const LeagueCombobox = ({
  leagues,
  value,
  onValueChange,
  className,
}: LeagueComboboxProps) => (
  <Combobox<League>
    items={leagues}
    value={value}
    onValueChange={onValueChange}
    isItemEqualToValue={isSameLeague}
    itemToStringLabel={(league) => league.name}
  >
    <ComboboxInputGroup
      className={cn('h-10 rounded-full bg-card pl-1.5', className)}
    >
      {value?.logoUrl && (
        <img
          src={value.logoUrl}
          alt={''}
          className={
            'absolute top-1/2 left-3.5 size-4 shrink-0 -translate-y-1/2 object-contain'
          }
          onError={(event) => {
            event.currentTarget.style.visibility = 'hidden';
          }}
        />
      )}
      <ComboboxInput
        aria-label={'Filtrar por liga'}
        placeholder={'Todas as ligas'}
        className={cn(
          'font-semibold placeholder:font-medium',
          value?.logoUrl && 'pl-7',
        )}
      />
      {value && <ComboboxClear aria-label={'Limpar liga'} />}
      <ComboboxTrigger className={'pr-3'} />
    </ComboboxInputGroup>

    <ComboboxPopup>
      <ComboboxEmpty>{'Nenhuma liga encontrada.'}</ComboboxEmpty>
      <ComboboxList>
        {(league: League) => (
          <ComboboxItem key={league.id} value={league}>
            <LeagueCell logoUrl={league.logoUrl} name={league.name} />
          </ComboboxItem>
        )}
      </ComboboxList>
    </ComboboxPopup>
  </Combobox>
);
