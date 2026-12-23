import { CircleAlertIcon, XIcon } from 'lucide-react';
import { type Control, Controller } from 'react-hook-form';
import { Button } from '@/components/ui';
import type { MatchTeamWithPlayers } from '@/features/season/tournaments';
import { cn } from '@/lib';
import type {
  MatchGoalsFieldName,
  MatchGoalsFormValues,
} from '@/shared/features/tournaments';
import { PlayerCombobox } from './player-combobox';

type GoalCardProps = {
  index: number;
  team: MatchTeamWithPlayers;
  fieldName: MatchGoalsFieldName;
  control: Control<MatchGoalsFormValues>;
  scorerId: string;
  scorerError?: string;
  onRemove: () => void;
};

// Um gol em edição: autor em cima, assistência recuada embaixo (só depois
// de escolher o autor).
export const GoalCard = ({
  index,
  team,
  fieldName,
  control,
  scorerId,
  scorerError,
  onRemove,
}: GoalCardProps) => {
  const number = index + 1;
  const errorId = `${fieldName}-${index}-scorer-error`;
  const assistOptions = team.players.filter((player) => player.id !== scorerId);

  return (
    <div
      className={cn(
        'flex flex-col gap-1.5 rounded-xl border bg-background/50 p-2.5',
        scorerError && 'border-accent/45',
      )}
    >
      <div className={'flex items-center gap-2'}>
        <span
          className={cn(
            'grid size-7 shrink-0 place-items-center rounded-lg bg-surface-raised font-mono font-semibold text-muted-foreground text-xs',
            scorerError && 'bg-accent-surface text-accent',
          )}
        >
          {String(number).padStart(2, '0')}
        </span>
        <Controller
          control={control}
          name={`${fieldName}.${index}.scorerId`}
          render={({ field }) => (
            <PlayerCombobox
              variant={'scorer'}
              label={`Artilheiro do gol ${number}`}
              players={team.players}
              value={field.value}
              onValueChange={field.onChange}
              onBlur={field.onBlur}
              placeholder={'Quem marcou?'}
              invalid={!!scorerError}
              describedBy={scorerError ? errorId : undefined}
            />
          )}
        />
        <Button
          type={'button'}
          variant={'ghost'}
          size={'icon'}
          aria-label={`Remover gol ${number}`}
          onClick={onRemove}
          className={'text-muted-foreground'}
        >
          <XIcon />
        </Button>
      </div>

      {scorerError && (
        <span
          id={errorId}
          className={
            'flex items-center gap-1.5 pl-9 font-medium text-critical text-xs'
          }
        >
          <CircleAlertIcon aria-hidden={'true'} className={'size-3.5'} />
          {scorerError}
        </span>
      )}

      <div className={'flex items-center pr-10 pl-9'}>
        <Controller
          control={control}
          name={`${fieldName}.${index}.assistId`}
          render={({ field }) => (
            <PlayerCombobox
              variant={'assist'}
              label={`Assistência do gol ${number}`}
              players={assistOptions}
              value={field.value}
              onValueChange={field.onChange}
              onBlur={field.onBlur}
              placeholder={
                scorerId ? 'Adicionar assistência' : 'Escolha o autor primeiro'
              }
              disabled={!scorerId}
            />
          )}
        />
      </div>
    </div>
  );
};
