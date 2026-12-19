import {
  CircleAlertIcon,
  CircleCheckIcon,
  MinusIcon,
  PlusIcon,
} from 'lucide-react';
import type { Control, FieldErrors } from 'react-hook-form';
import { Controller, useWatch } from 'react-hook-form';
import {
  Button,
  Field,
  FieldDescription,
  FieldLabel,
  Switch,
} from '@/components';
import {
  CONFEDERATION_LABELS,
  type CreateTournamentFormValues,
  QUOTA_CONFEDERATIONS,
  type QuotaConfederation,
  sumConfederationQuotas,
} from '@/features/season/tournaments';
import { cn } from '@/lib';

// Cor de cada confederação na barra de distribuição das vagas.
export const QUOTA_BAR_CLASSES: Record<QuotaConfederation, string> = {
  UEFA: 'bg-accent',
  CONMEBOL: 'bg-info',
  CONCACAF: 'bg-value',
  AFC: 'bg-success',
};

type ConfederationQuotasFieldsProps = {
  control: Control<CreateTournamentFormValues>;
  errors: FieldErrors<CreateTournamentFormValues>;
  maxTeamsValue: string;
};

export const ConfederationQuotasFields = ({
  control,
  errors,
  maxTeamsValue,
}: ConfederationQuotasFieldsProps) => {
  const enabled = useWatch({ control, name: 'useConfederationQuotas' });
  const quotas = useWatch({ control, name: 'confederationQuotas' });

  const maxTeams = Number(maxTeamsValue) || 0;
  const distributed = sumConfederationQuotas(quotas);
  const isComplete = maxTeams > 0 && distributed === maxTeams;
  const remaining = maxTeams - distributed;

  return (
    <Field>
      <div className={'flex items-start justify-between gap-3'}>
        <div className={'flex flex-col gap-1'}>
          <FieldLabel htmlFor={'use-confederation-quotas'}>
            Cotas por região
          </FieldLabel>
          <FieldDescription>
            Defina quantos times de cada confederação vão disputar. Os times que
            você não escolher na próxima etapa são sorteados dentro das cotas.
          </FieldDescription>
        </div>

        <Controller
          name={'useConfederationQuotas'}
          control={control}
          render={({ field }) => (
            <Switch
              id={'use-confederation-quotas'}
              checked={field.value}
              onCheckedChange={field.onChange}
            />
          )}
        />
      </div>

      {enabled && (
        <div className={'@container flex flex-col gap-2'}>
          <div className={'grid gap-2 @xl:grid-cols-2'}>
            {QUOTA_CONFEDERATIONS.map((confederation) => (
              <Controller
                key={confederation}
                name={`confederationQuotas.${confederation}`}
                control={control}
                render={({ field }) => (
                  <div
                    className={cn(
                      'flex items-center justify-between gap-2 rounded-lg border px-3 py-2',
                      field.value > 0 && 'border-accent/40 bg-accent-surface',
                    )}
                  >
                    <div className={'flex min-w-0 items-center gap-2'}>
                      <span
                        aria-hidden={'true'}
                        className={cn(
                          'h-7 w-1.5 shrink-0 rounded-full',
                          QUOTA_BAR_CLASSES[confederation],
                        )}
                      />
                      <div className={'flex min-w-0 flex-col'}>
                        <span className={'font-mono font-semibold text-xs'}>
                          {confederation}
                        </span>
                        <span
                          className={'truncate text-muted-foreground text-xs'}
                        >
                          {CONFEDERATION_LABELS[confederation]}
                        </span>
                      </div>
                    </div>

                    <div className={'flex shrink-0 items-center gap-1'}>
                      <Button
                        type={'button'}
                        variant={'outline'}
                        size={'icon-sm'}
                        className={'size-10 @xl:size-8'}
                        aria-label={`Remover vaga de ${confederation}`}
                        disabled={field.value <= 0}
                        onClick={() => field.onChange(field.value - 1)}
                      >
                        <MinusIcon />
                      </Button>
                      <span
                        className={
                          'w-6 text-center font-mono font-semibold text-sm tabular-nums'
                        }
                      >
                        {field.value}
                      </span>
                      <Button
                        type={'button'}
                        variant={'outline'}
                        size={'icon-sm'}
                        className={'size-10 @xl:size-8'}
                        aria-label={`Adicionar vaga de ${confederation}`}
                        disabled={remaining <= 0}
                        onClick={() => field.onChange(field.value + 1)}
                      >
                        <PlusIcon />
                      </Button>
                    </div>
                  </div>
                )}
              />
            ))}
          </div>

          {maxTeams > 0 && (
            <div
              aria-hidden={'true'}
              className={
                'flex h-2 gap-0.5 overflow-hidden rounded-full bg-muted'
              }
            >
              {QUOTA_CONFEDERATIONS.map((confederation) => {
                const value = quotas?.[confederation] ?? 0;
                if (value <= 0) return null;
                return (
                  <span
                    key={confederation}
                    className={cn(
                      'h-full rounded-full transition-all',
                      QUOTA_BAR_CLASSES[confederation],
                    )}
                    style={{ width: `${(value / maxTeams) * 100}%` }}
                  />
                );
              })}
            </div>
          )}

          <div
            className={cn(
              'flex items-center gap-1.5 text-sm',
              isComplete ? 'text-success' : 'text-muted-foreground',
              errors.confederationQuotas && !isComplete && 'text-destructive',
            )}
          >
            {isComplete ? (
              <CircleCheckIcon className={'size-3.5 shrink-0'} />
            ) : (
              <CircleAlertIcon className={'size-3.5 shrink-0'} />
            )}
            {maxTeams > 0
              ? `${distributed} de ${maxTeams} vagas distribuídas`
              : 'Escolha a quantidade de times antes de distribuir as vagas'}
          </div>
        </div>
      )}
    </Field>
  );
};
