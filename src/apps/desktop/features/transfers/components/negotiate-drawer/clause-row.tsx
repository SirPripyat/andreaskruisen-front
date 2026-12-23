import { XIcon } from 'lucide-react';
import { type Control, Controller, useWatch } from 'react-hook-form';
import { Button, type SelectOption, SelectOptions } from '@/components/ui';
import {
  CLAUSE_TYPE_LABELS,
  type CreateNegotiationFormValues,
} from '@/features/season/negotiations';
import { cn } from '@/lib';

const NUMBER_FIELD: Partial<
  Record<
    CreateNegotiationFormValues['clauses'][number]['type'],
    { name: 'matchesCount' | 'amount'; suffix: string; label: string }
  >
> = {
  LEI_DO_EX: { name: 'matchesCount', suffix: 'partidas', label: 'Partidas' },
  DIREITO_DE_RECOMPRA: {
    name: 'amount',
    suffix: 'moedas',
    label: 'Valor em moedas',
  },
  BONUS_POR_TITULO: {
    name: 'amount',
    suffix: 'por título',
    label: 'Moedas por título',
  },
};

type ClauseRowProps = {
  control: Control<CreateNegotiationFormValues>;
  index: number;
  playerOptions: SelectOption[];
  onRemove: () => void;
};

export const ClauseRow = ({
  control,
  index,
  playerOptions,
  onRemove,
}: ClauseRowProps) => {
  const type = useWatch({ control, name: `clauses.${index}.type` });
  const numberField = NUMBER_FIELD[type];

  return (
    <div
      className={
        'flex min-h-13 items-center gap-3 rounded-[10px] border bg-surface-raised py-2 pr-2 pl-3.5'
      }
    >
      <span
        className={
          'shrink-0 whitespace-nowrap rounded-md bg-info-surface px-2 py-1 font-mono font-semibold text-[11px] text-info uppercase tracking-[0.04em]'
        }
      >
        {CLAUSE_TYPE_LABELS[type]}
      </span>

      <Controller
        name={`clauses.${index}.playerId`}
        control={control}
        render={({ field }) => (
          <div className={'min-w-0 flex-1'}>
            <SelectOptions
              value={field.value}
              onValueChange={field.onChange}
              options={[
                { value: '', label: 'Jogador', disabled: true },
                ...playerOptions,
              ]}
              triggerClassName={'w-full'}
            />
          </div>
        )}
      />

      {numberField && (
        <Controller
          key={numberField.name}
          name={`clauses.${index}.${numberField.name}`}
          control={control}
          render={({ field, fieldState }) => (
            <label
              className={cn(
                'flex h-9 shrink-0 items-center gap-1.5 rounded-lg border bg-surface px-2.5 font-mono text-muted-foreground text-xs focus-within:border-ring',
                fieldState.invalid && 'border-critical',
              )}
            >
              <input
                type={'number'}
                min={1}
                inputMode={'numeric'}
                aria-label={numberField.label}
                aria-invalid={fieldState.invalid}
                value={field.value ?? ''}
                onChange={(event) =>
                  field.onChange(
                    event.target.value === ''
                      ? undefined
                      : Number(event.target.value),
                  )
                }
                className={
                  'w-14 bg-transparent text-right text-foreground tabular-nums outline-none [&::-webkit-inner-spin-button]:appearance-none'
                }
              />
              {numberField.suffix}
            </label>
          )}
        />
      )}

      <Controller
        name={`clauses.${index}.terms`}
        control={control}
        render={({ field }) => (
          <input
            aria-label={'Termos da cláusula (opcional)'}
            placeholder={'Termos (opcional)'}
            value={field.value ?? ''}
            onChange={field.onChange}
            className={
              'h-9 w-36 min-w-0 shrink rounded-lg border bg-surface px-2.5 text-xs outline-none placeholder:text-muted-foreground focus-visible:border-ring'
            }
          />
        )}
      />

      <Button
        type={'button'}
        variant={'ghost'}
        size={'icon'}
        aria-label={'Remover cláusula'}
        onClick={onRemove}
        className={'shrink-0 text-muted-foreground'}
      >
        <XIcon className={'size-3.5'} />
      </Button>
    </div>
  );
};
