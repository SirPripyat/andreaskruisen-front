import { SearchIcon } from 'lucide-react';
import { type ReactNode, useState } from 'react';
import { toast } from 'sonner';
import { FilterChips } from '@/components';
import { FieldError } from '@/components/ui';
import type { RosterBySector } from '@/features/season/squads';
import { cn } from '@/lib';
import {
  filterRosterPlayers,
  findRosterPlayers,
  flattenRoster,
  MAX_PLAYERS_PER_SIDE,
  POSITION_FILTER_OPTIONS,
  type PositionFilter,
} from '../../utils';
import { RosterPlayerRow } from './roster-player-row';
import { SelectedPlayerSlot } from './selected-player-slot';

const SLOT_INDEXES = Array.from({ length: MAX_PLAYERS_PER_SIDE }, (_, i) => i);

type TradeSidePanelProps = {
  label: string;
  labelClassName: string;
  // Cabeçalho do time: card fixo (meu time) ou o seletor do outro lado.
  teamSlot: ReactNode;
  hasTeam: boolean;
  // Rótulo da busca: "seu elenco", "Palmeiras"...
  searchTarget: string;
  roster: RosterBySector | undefined;
  isRosterPending: boolean;
  value: string[];
  onChange: (playerIds: string[]) => void;
  error?: string;
};

// Um lado da mesa de troca: time, as vagas escolhidas e o elenco com busca e
// filtro de posição. Serve aos dois modos do NegotiateDrawer.
export const TradeSidePanel = ({
  label,
  labelClassName,
  teamSlot,
  hasTeam,
  searchTarget,
  roster,
  isRosterPending,
  value,
  onChange,
  error,
}: TradeSidePanelProps) => {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<PositionFilter>('ALL');

  const selectedPlayers = findRosterPlayers(roster, value);
  const visiblePlayers = filterRosterPlayers(
    flattenRoster(roster),
    filter,
    query,
  );

  const toggle = (playerId: string) => {
    if (value.includes(playerId))
      return onChange(value.filter((id) => id !== playerId));
    if (value.length >= MAX_PLAYERS_PER_SIDE) {
      toast.error(`Máximo de ${MAX_PLAYERS_PER_SIDE} jogadores por lado.`);
      return;
    }
    onChange([...value, playerId]);
  };

  return (
    <section
      aria-label={label}
      className={
        'flex min-w-0 flex-col gap-3.5 rounded-[14px] border bg-surface-raised p-4'
      }
    >
      <div className={'flex items-center justify-between'}>
        <span
          className={cn(
            'font-mono font-semibold text-[11px] uppercase tracking-[0.08em]',
            labelClassName,
          )}
        >
          {label}
        </span>
        <span className={'font-mono text-[11px] text-muted-foreground'}>
          {`${value.length}/${MAX_PLAYERS_PER_SIDE}`}
        </span>
      </div>

      {teamSlot}

      <div className={'flex flex-col gap-2'}>
        {SLOT_INDEXES.map((index) => (
          <SelectedPlayerSlot
            key={selectedPlayers[index]?.id ?? `empty-${index}`}
            player={selectedPlayers[index]}
            onRemove={() => toggle(value[index])}
          />
        ))}
      </div>

      <span aria-hidden={'true'} className={'h-px bg-border'} />

      {hasTeam ? (
        <>
          <label
            className={
              'flex h-9 items-center gap-2 rounded-lg border bg-surface px-2.5 text-muted-foreground focus-within:border-ring'
            }
          >
            <SearchIcon aria-hidden={'true'} className={'size-3.5'} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={`Buscar no ${searchTarget}`}
              aria-label={`Buscar no ${searchTarget}`}
              className={
                'min-w-0 flex-1 bg-transparent text-[13px] text-foreground outline-none'
              }
            />
          </label>

          <FilterChips
            size={'sm'}
            wrap={true}
            value={filter}
            onChange={setFilter}
            options={POSITION_FILTER_OPTIONS}
            ariaLabel={'Filtrar por posição'}
          />

          <div
            className={
              '-mr-1.5 flex h-74 flex-col gap-0.5 overflow-y-auto pr-1'
            }
          >
            {isRosterPending && (
              <p className={'m-auto text-muted-foreground text-xs'}>
                {'Carregando elenco...'}
              </p>
            )}
            {!isRosterPending && visiblePlayers.length === 0 && (
              <p className={'m-auto text-center text-muted-foreground text-xs'}>
                {query || filter !== 'ALL'
                  ? 'Nenhum jogador com esse filtro.'
                  : 'Nenhum jogador disponível neste time.'}
              </p>
            )}
            {visiblePlayers.map((player) => (
              <RosterPlayerRow
                key={player.id}
                player={player}
                selected={value.includes(player.id)}
                onToggle={() => toggle(player.id)}
              />
            ))}
          </div>
        </>
      ) : (
        <div
          className={
            'flex h-97 items-center justify-center rounded-[10px] border border-dashed p-6 text-center text-muted-foreground text-xs'
          }
        >
          {'Escolha um time para ver o elenco disponível.'}
        </div>
      )}

      <FieldError errors={error ? [{ message: error }] : undefined} />
    </section>
  );
};
