import { SearchIcon, SportShoeIcon } from 'lucide-react';
import {
  Combobox,
  ComboboxClear,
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
import type { MatchPlayerOption } from '@/features/season/tournaments';
import { cn } from '@/lib';
import {
  groupPlayersByPosition,
  type PlayerGroup,
} from '@/shared/features/tournaments';
import { PlayerAvatar } from './player-avatar';
import { PositionChip } from './position-chip';

const isSamePlayer = (a: MatchPlayerOption, b: MatchPlayerOption) =>
  a.id === b.id;

const filterPlayer = (player: MatchPlayerOption, query: string) =>
  player.name.toLowerCase().includes(query.toLowerCase());

type PlayerComboboxProps = {
  // Autor: campo grande, com avatar e posição. Assistência: menor, com o
  // ícone de chuteira.
  variant: 'scorer' | 'assist';
  label: string;
  players: MatchPlayerOption[];
  value: string;
  onValueChange: (value: string) => void;
  onBlur?: () => void;
  placeholder: string;
  disabled?: boolean;
  invalid?: boolean;
  describedBy?: string;
};

export const PlayerCombobox = ({
  variant,
  label,
  players,
  value,
  onValueChange,
  onBlur,
  placeholder,
  disabled,
  invalid,
  describedBy,
}: PlayerComboboxProps) => {
  const groups = groupPlayersByPosition(players);
  const selectedPlayer = players.find((player) => player.id === value) ?? null;
  const isScorer = variant === 'scorer';

  return (
    <Combobox<MatchPlayerOption>
      items={groups}
      value={selectedPlayer}
      onValueChange={(player) => onValueChange(player?.id ?? '')}
      isItemEqualToValue={isSamePlayer}
      itemToStringLabel={(player) => player.name}
      filter={filterPlayer}
      disabled={disabled}
    >
      <ComboboxInputGroup
        className={cn(
          'min-w-0 flex-1 rounded-[10px] border-border-strong bg-surface',
          isScorer ? 'h-11' : 'h-9',
          disabled && 'opacity-50',
        )}
      >
        <span
          className={
            'pointer-events-none absolute top-1/2 left-2 flex -translate-y-1/2 items-center text-muted-foreground'
          }
        >
          {isScorer && selectedPlayer && (
            <PlayerAvatar player={selectedPlayer} />
          )}
          {isScorer && !selectedPlayer && (
            <SearchIcon aria-hidden={'true'} className={'ml-1 size-4'} />
          )}
          {!isScorer && (
            <SportShoeIcon aria-hidden={'true'} className={'ml-0.5 size-3.5'} />
          )}
        </span>
        <ComboboxInput
          aria-label={label}
          aria-invalid={invalid}
          aria-describedby={describedBy}
          placeholder={placeholder}
          onBlur={onBlur}
          className={cn(
            isScorer
              ? 'pl-10 text-sm md:text-sm'
              : 'pl-7.5 text-[13px] md:text-[13px]',
            selectedPlayer && isScorer && 'pr-14 font-medium',
          )}
        />
        {isScorer && selectedPlayer && (
          <PositionChip
            position={selectedPlayer.position}
            className={'pointer-events-none absolute right-8'}
          />
        )}
        {selectedPlayer && <ComboboxClear aria-label={'Limpar seleção'} />}
      </ComboboxInputGroup>

      <ComboboxPopup>
        <ComboboxEmpty>{'Nenhum jogador encontrado.'}</ComboboxEmpty>
        <ComboboxList>
          {(group: PlayerGroup) => (
            <ComboboxGroup key={group.label} items={group.items}>
              <ComboboxGroupLabel>{group.label}</ComboboxGroupLabel>
              <ComboboxCollection>
                {(player: MatchPlayerOption) => (
                  <ComboboxItem key={player.id} value={player}>
                    <PlayerAvatar player={player} />
                    <span className={'flex-1 truncate'}>{player.name}</span>
                    <PositionChip position={player.position} />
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
