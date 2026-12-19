import { SearchIcon } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Button, Input } from '@/components/ui';
import type { MatchPlayerOption } from '@/features/season/tournaments';
import { cn } from '@/lib';
import { groupPlayersByPosition } from '@/shared/features/tournaments';
import { GoalPlayerAvatar } from './goal-player-avatar';
import type { GoalSide } from './goal-side';

export type PlayerListProps = {
  side: GoalSide;
  players: MatchPlayerOption[];
  selectedId: string;
  onPick: (playerId: string) => void;
};

// Lista com busca isolada num componente próprio: o pai troca a `key` a cada
// gol/etapa, o que zera a busca sem precisar de efeito.
export const PlayerList = ({
  side,
  players,
  selectedId,
  onPick,
}: PlayerListProps) => {
  const [query, setQuery] = useState('');

  const groups = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const filtered = normalized
      ? players.filter((player) =>
          player.name.toLowerCase().includes(normalized),
        )
      : players;

    return groupPlayersByPosition(filtered);
  }, [players, query]);

  return (
    <>
      <div className={'relative mx-4 mt-3 mb-1 shrink-0'}>
        <label htmlFor={'goal-player-search'} className={'sr-only'}>
          {'Buscar jogador'}
        </label>
        <SearchIcon
          className={
            'pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground'
          }
        />
        <Input
          id={'goal-player-search'}
          type={'search'}
          placeholder={'Buscar jogador'}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className={'h-11 rounded-xl bg-background pl-9 text-base'}
        />
      </div>

      <div className={'min-h-0 flex-1 overflow-y-auto px-2 pb-6'}>
        {groups.map((group) => (
          <div key={group.label}>
            <p
              className={
                'px-2 pt-3 pb-1 font-semibold text-[11px] text-muted-foreground uppercase tracking-wider'
              }
            >
              {group.label}
            </p>
            {group.items.map((player) => (
              <Button
                variant={'unstyled'}
                key={player.id}
                type={'button'}
                aria-pressed={player.id === selectedId}
                onClick={() => onPick(player.id)}
                className={cn(
                  'flex min-h-13 w-full items-center gap-3 rounded-xl px-2 py-1.5 text-left active:bg-muted/60',
                  player.id === selectedId && 'bg-accent-surface',
                )}
              >
                <GoalPlayerAvatar player={player} side={side} />
                <span
                  className={'min-w-0 flex-1 truncate font-medium text-[15px]'}
                >
                  {player.name}
                </span>
                <span
                  className={
                    'shrink-0 rounded-md border px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground'
                  }
                >
                  {player.position}
                </span>
              </Button>
            ))}
          </div>
        ))}

        {groups.length === 0 && (
          <p className={'px-4 py-6 text-center text-muted-foreground text-sm'}>
            {'Nenhum jogador encontrado.'}
          </p>
        )}
      </div>
    </>
  );
};
