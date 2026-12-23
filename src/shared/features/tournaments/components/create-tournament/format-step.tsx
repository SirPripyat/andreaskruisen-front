import type { Control, FieldErrors, UseFormSetValue } from 'react-hook-form';
import { Controller, useWatch } from 'react-hook-form';
import { Field, FieldLabel } from '@/components';
import type {
  CreateTournamentFormValues,
  TournamentFormat,
} from '@/features/season/tournaments';
import { ConfederationQuotasFields } from './confederation-quotas-fields';
import { GroupStageConfigFields } from './group-stage-config-fields';
import { TournamentFormatPicker } from './tournament-format-picker';

type FormatStepProps = {
  control: Control<CreateTournamentFormValues>;
  errors: FieldErrors<CreateTournamentFormValues>;
  maxTeamsValue: string;
  onMaxTeamsChange: (value: string) => void;
  onFormatChange: (format: TournamentFormat) => void;
  setValue: UseFormSetValue<CreateTournamentFormValues>;
};

export const FormatStep = ({
  control,
  errors,
  maxTeamsValue,
  onMaxTeamsChange,
  onFormatChange,
  setValue,
}: FormatStepProps) => {
  const format = useWatch({ control, name: 'format' });

  return (
    <>
      <Field data-invalid={!!errors.format || !!errors.maxTeams}>
        <FieldLabel>Formato & vagas</FieldLabel>
        <Controller
          name={'format'}
          control={control}
          render={({ field }) => (
            <TournamentFormatPicker
              format={field.value}
              onFormatChange={onFormatChange}
              maxTeams={maxTeamsValue}
              onMaxTeamsChange={onMaxTeamsChange}
              error={errors.maxTeams?.message}
            />
          )}
        />
      </Field>

      {format === 'GROUP_STAGE_KNOCKOUT' && (
        <GroupStageConfigFields
          control={control}
          errors={errors}
          maxTeamsValue={maxTeamsValue}
          setValue={setValue}
        />
      )}

      <ConfederationQuotasFields
        control={control}
        errors={errors}
        maxTeamsValue={maxTeamsValue}
      />
    </>
  );
};
