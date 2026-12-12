import { CheckIcon, SearchIcon } from 'lucide-react';
import { useMemo, useState } from 'react';
import { BottomSheet, BottomSheetHeader } from '@/apps/mobile/components';
import { Button, Input } from '@/components/ui';
import {
  groupPlayersByPosition,
  type MatchPlayerOption,
  type MatchTeamWithPlayers,
} from '@/features/season/tournaments';
import { cn } from '@/lib';
import { GoalPlayerAvatar } from './goal-player-avatar';
import type { GoalSide, PickerStep } from './goal-side';

type PlayerListProps = {
  side: GoalSide;
  players: MatchPlayerOption[];
  selectedId: string;
  onPick: (playerId: string) => void;
};

// Lista com busca isolada num componente próprio: o pai troca a `key` a cada
// gol/etapa, o que zera a busca sem precisar de efeito.
const PlayerList = ({ side, players, selectedId, onPick }: PlayerListProps) => {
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
              <button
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
              </button>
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

type GoalPlayerPickerProps = {
  open: boolean;
  side: GoalSide;
  team: MatchTeamWithPlayers;
  goalNumber: number;
  goalsCount: number;
  step: PickerStep;
  jumped: boolean;
  scorerId: string;
  assistId: string;
  onPickScorer: (playerId: string) => void;
  onPickAssist: (playerId: string) => void;
  onBack: () => void;
  onClose: () => void;
};

export const GoalPlayerPicker = ({
  open,
  side,
  team,
  goalNumber,
  goalsCount,
  step,
  jumped,
  scorerId,
  assistId,
  onPickScorer,
  onPickAssist,
  onBack,
  onClose,
}: GoalPlayerPickerProps) => {
  const isAssist = step === 'assist';
  const scorer = team.players.find((player) => player.id === scorerId);
  // Quem marcou não pode ser o próprio assistente.
  const players = isAssist
    ? team.players.filter((player) => player.id !== scorerId)
    : team.players;

  return (
    <BottomSheet
      size={'tall'}
      open={open}
      onOpenChange={(next) => !next && onClose()}
    >
      <BottomSheetHeader
        title={isAssist ? 'Quem deu a assistência?' : 'Quem marcou?'}
        description={`Gol ${goalNumber} de ${goalsCount} · ${team.name}`}
        onBack={isAssist ? onBack : undefined}
      />

      {jumped && (
        <span
          className={
            'mx-4 mt-2 inline-flex w-fit items-center gap-1 rounded-full bg-success-surface px-2 py-0.5 font-semibold text-success text-xs'
          }
        >
          <CheckIcon className={'size-3'} />
          {'Gol anterior salvo, próximo sem autor'}
        </span>
      )}

      <div className={'flex shrink-0 gap-1.5 px-4 pt-2 pb-1'}>
        {(['scorer', 'assist'] as const).map((item, index) => {
          const active = item === 'scorer' || isAssist;

          return (
            <div
              key={item}
              className={cn(
                'flex flex-1 flex-col gap-1 font-semibold text-[11px] uppercase tracking-wide',
                active ? 'text-accent' : 'text-muted-foreground',
              )}
            >
              <span
                className={cn(
                  'h-1 rounded-full',
                  active ? 'bg-accent' : 'bg-border',
                )}
              />
              {`${index + 1} · ${item === 'scorer' ? 'Autor' : 'Assistência'}`}
            </div>
          );
        })}
      </div>

      {isAssist && scorer && (
        <div className={'flex shrink-0 flex-col gap-2.5 px-4 pt-2'}>
          <div
            className={
              'flex items-center gap-2.5 rounded-xl bg-background py-1.5 pr-1.5 pl-2.5'
            }
          >
            <GoalPlayerAvatar player={scorer} side={side} />
            <span className={'flex min-w-0 flex-1 flex-col'}>
              <span className={'text-muted-foreground text-xs'}>
                {'Gol de'}
              </span>
              <span className={'truncate font-semibold text-sm'}>
                {scorer.name}
              </span>
            </span>
            <Button
              type={'button'}
              variant={'ghost'}
              className={'h-9 text-accent'}
              onClick={onBack}
            >
              {'Trocar'}
            </Button>
          </div>
          <Button
            type={'button'}
            variant={'outline'}
            aria-pressed={!assistId}
            className={
              'h-13 rounded-xl border-[1.5px] border-foreground text-[15px]'
            }
            onClick={() => onPickAssist('')}
          >
            {'Sem assistência'}
          </Button>
        </div>
      )}

      <PlayerList
        key={`${side}-${goalNumber}-${step}`}
        side={side}
        players={players}
        selectedId={isAssist ? assistId : scorerId}
        onPick={isAssist ? onPickAssist : onPickScorer}
      />
    </BottomSheet>
  );
};
