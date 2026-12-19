import { CheckIcon } from 'lucide-react';
import { BottomSheet, BottomSheetHeader } from '@/apps/mobile/components';
import { Button } from '@/components/ui';
import type { MatchTeamWithPlayers } from '@/features/season/tournaments';
import { cn } from '@/lib';
import { GoalPlayerAvatar } from './goal-player-avatar';
import type { GoalSide, PickerStep } from './goal-side';
import { PlayerList } from './player-list';

// Lista com busca isolada num componente próprio: o pai troca a `key` a cada
// gol/etapa, o que zera a busca sem precisar de efeito.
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
