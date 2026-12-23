import { PlusIcon, VolleyballIcon } from 'lucide-react';
import type {
  Control,
  FieldErrors,
  UseFieldArrayReturn,
} from 'react-hook-form';
import { TeamCrest } from '@/components';
import { Button } from '@/components/ui';
import type { MatchTeamWithPlayers } from '@/features/season/tournaments';
import { pluralize } from '@/lib';
import type {
  MatchGoalRow,
  MatchGoalsFieldName,
  MatchGoalsFormValues,
} from '@/shared/features/tournaments';
import { GoalCard } from './goal-card';

type TeamGoalsColumnProps = {
  team: MatchTeamWithPlayers;
  fieldName: MatchGoalsFieldName;
  control: Control<MatchGoalsFormValues>;
  fieldArray: UseFieldArrayReturn<MatchGoalsFormValues, MatchGoalsFieldName>;
  rows: MatchGoalRow[];
  errors: FieldErrors<MatchGoalsFormValues>;
};

export const TeamGoalsColumn = ({
  team,
  fieldName,
  control,
  fieldArray,
  rows,
  errors,
}: TeamGoalsColumnProps) => {
  const { fields, append, remove } = fieldArray;

  return (
    <fieldset className={'flex min-w-0 flex-col gap-2.5'}>
      <legend className={'sr-only'}>{`Gols do ${team.name}`}</legend>
      <div className={'flex h-8 items-center gap-2.5'}>
        <TeamCrest size={'sm'} crestUrl={team.crestUrl} name={team.name} />
        <span className={'truncate font-semibold text-sm'}>{team.name}</span>
        <span
          className={'ml-auto shrink-0 font-mono text-muted-foreground text-xs'}
        >
          {`${fields.length} ${pluralize(fields.length, 'gol', 'gols')}`}
        </span>
      </div>

      {fields.length === 0 && (
        <div
          className={
            'flex items-center gap-3 rounded-xl border bg-background/50 p-4 text-[13px] text-muted-foreground'
          }
        >
          <span
            className={
              'grid size-9 shrink-0 place-items-center rounded-[10px] bg-surface-raised'
            }
          >
            <VolleyballIcon aria-hidden={'true'} className={'size-4'} />
          </span>
          {`Nenhum gol do ${team.name} ainda.`}
        </div>
      )}

      {fields.map((field, index) => (
        <GoalCard
          key={field.id}
          index={index}
          team={team}
          fieldName={fieldName}
          control={control}
          scorerId={rows[index]?.scorerId ?? ''}
          scorerError={errors[fieldName]?.[index]?.scorerId?.message}
          onRemove={() => remove(index)}
        />
      ))}

      <Button
        type={'button'}
        variant={'unstyled'}
        onClick={() => append({ scorerId: '', assistId: '' })}
        className={
          'flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full border border-border-strong border-dashed font-semibold text-[13px] text-muted-foreground outline-none transition-colors hover:border-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring'
        }
      >
        <PlusIcon aria-hidden={'true'} className={'size-4'} />
        {`Gol do ${team.name}`}
      </Button>
    </fieldset>
  );
};
