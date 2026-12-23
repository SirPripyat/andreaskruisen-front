import { CircleAlertIcon, CircleCheckIcon } from 'lucide-react';
import type { Control, FieldErrors, UseFormSetValue } from 'react-hook-form';
import { Controller } from 'react-hook-form';
import { Field, FieldError, FieldLabel, Switch } from '@/components';
import { Button } from '@/components/ui';
import type { CreateTournamentFormValues } from '@/features/season/tournaments';
import { cn, pluralize } from '@/lib';
import {
  GROUP_SIZE_OPTIONS,
  GROUPS_COUNT_OPTIONS,
  useGroupStageConfig,
} from '../../hooks/use-group-stage-config';
import { ChipPicker } from './chip-picker';

type GroupStageConfigFieldsProps = {
  control: Control<CreateTournamentFormValues>;
  errors: FieldErrors<CreateTournamentFormValues>;
  maxTeamsValue: string;
  setValue: UseFormSetValue<CreateTournamentFormValues>;
};

export const GroupStageConfigFields = ({
  control,
  errors,
  maxTeamsValue,
  setValue,
}: GroupStageConfigFieldsProps) => {
  const groupStageErrors = errors.groupStageConfig;
  const {
    groupSize,
    groupsCount,
    qualifiersPerGroup,
    maxTeams,
    classifiedCount,
    byeCount,
    hasQualifiers,
    isValid,
    qualifiersOptions,
    setGroupSize,
    setGroupsCount,
    setQualifiersPerGroup,
  } = useGroupStageConfig({ control, setValue, maxTeamsValue });

  return (
    <div className={'flex flex-col gap-3 rounded-xl border border-border p-3'}>
      <div className={'grid grid-cols-1 gap-3 sm:grid-cols-2'}>
        <ChipPicker
          label={'Times por grupo'}
          htmlId={'group-stage-group-size'}
          options={GROUP_SIZE_OPTIONS}
          value={groupSize}
          onChange={setGroupSize}
        />

        <ChipPicker
          label={'Quantidade de grupos'}
          htmlId={'group-stage-groups-count'}
          options={GROUPS_COUNT_OPTIONS}
          value={groupsCount}
          onChange={setGroupsCount}
        />
      </div>

      <Field data-invalid={!!groupStageErrors?.qualifiersPerGroup}>
        <FieldLabel htmlFor={'group-stage-qualifiers'}>
          {'Classificados por grupo'}
        </FieldLabel>
        <div
          id={'group-stage-qualifiers'}
          className={'flex flex-wrap items-center gap-2'}
        >
          {qualifiersOptions.map((option) => {
            const selected = option === qualifiersPerGroup;
            return (
              <Button
                variant={'unstyled'}
                key={option}
                type={'button'}
                aria-pressed={selected}
                onClick={() => setQualifiersPerGroup(option)}
                className={cn(
                  'flex h-8 min-w-10 items-center justify-center rounded-md border px-2.5 font-mono font-semibold text-sm transition-colors',
                  selected
                    ? 'border-accent bg-accent text-accent-foreground'
                    : 'border-border-strong hover:border-accent',
                )}
              >
                {option}
              </Button>
            );
          })}
        </div>
        <FieldError
          errors={
            groupStageErrors?.qualifiersPerGroup
              ? [groupStageErrors.qualifiersPerGroup]
              : undefined
          }
        />
      </Field>

      <div
        className={
          'flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'
        }
      >
        <div className={'flex items-center gap-2'}>
          <Controller
            name={'groupStageConfig.doubleRound'}
            control={control}
            render={({ field }) => (
              <Switch
                id={'group-stage-double-round'}
                checked={field.value ?? false}
                onCheckedChange={field.onChange}
              />
            )}
          />
          <FieldLabel
            htmlFor={'group-stage-double-round'}
            className={'font-normal'}
          >
            {'Ida e volta dentro do grupo'}
          </FieldLabel>
        </div>

        <div className={'flex items-center gap-2'}>
          <Controller
            name={'groupStageConfig.keepOwnedTeamsInSameGroup'}
            control={control}
            render={({ field }) => (
              <Switch
                id={'group-stage-keep-owned-teams'}
                checked={field.value ?? false}
                onCheckedChange={field.onChange}
              />
            )}
          />
          <FieldLabel
            htmlFor={'group-stage-keep-owned-teams'}
            className={'font-normal'}
          >
            {'Manter times dos participantes no mesmo grupo'}
          </FieldLabel>
        </div>
      </div>

      {hasQualifiers && (
        <div
          className={cn(
            'flex items-center gap-1.5 font-mono text-xs',
            isValid ? 'text-accent-hover' : 'text-destructive',
          )}
        >
          {isValid ? (
            <CircleCheckIcon className={'size-3.5 shrink-0'} />
          ) : (
            <CircleAlertIcon className={'size-3.5 shrink-0'} />
          )}
          {isValid
            ? `${maxTeams} times — ${groupsCount} ${pluralize(groupsCount, 'grupo', 'grupos')} de ${groupSize} — ${classifiedCount} classificados${byeCount > 0 ? ` (${byeCount} de bye direto pro mata-mata)` : ''}.`
            : 'Combinação inválida: o total de classificados precisa ser pelo menos 2.'}
        </div>
      )}
    </div>
  );
};
