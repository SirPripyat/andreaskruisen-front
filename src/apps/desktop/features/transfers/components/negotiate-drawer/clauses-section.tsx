import { PlusIcon } from 'lucide-react';
import { type Control, useFieldArray } from 'react-hook-form';
import { Button, FieldError } from '@/components/ui';
import {
  CLAUSE_TYPE_LABELS,
  type CreateNegotiationFormValues,
  NEGOTIATION_CLAUSE_TYPES,
} from '@/features/season/negotiations';
import type { RosterPlayer } from '@/features/season/squads';
import { ClauseRow } from './clause-row';

type ClausesSectionProps = {
  control: Control<CreateNegotiationFormValues>;
  dealPlayers: RosterPlayer[];
  error?: string;
};

export const ClausesSection = ({
  control,
  dealPlayers,
  error,
}: ClausesSectionProps) => {
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'clauses',
  });

  const playerOptions = dealPlayers.map((player) => ({
    value: player.id,
    label: player.name,
  }));
  const canAdd = playerOptions.length > 0;

  return (
    <section
      aria-labelledby={'negotiate-clauses-title'}
      className={'flex flex-col gap-2.5'}
    >
      <div className={'flex items-baseline justify-between gap-3'}>
        <h3
          id={'negotiate-clauses-title'}
          className={
            'font-bold font-display text-lg uppercase tracking-[0.02em]'
          }
        >
          {'Cláusulas'}
        </h3>
        <span className={'text-muted-foreground text-xs'}>
          {canAdd
            ? 'Valem para jogadores da proposta'
            : 'Escolha ao menos um jogador para adicionar cláusulas'}
        </span>
      </div>

      {fields.map((field, index) => (
        <ClauseRow
          key={field.id}
          control={control}
          index={index}
          playerOptions={playerOptions}
          onRemove={() => remove(index)}
        />
      ))}

      <div className={'flex flex-wrap gap-2'}>
        {NEGOTIATION_CLAUSE_TYPES.map((type) => (
          <Button
            key={type}
            type={'button'}
            variant={'outline'}
            size={'sm'}
            disabled={!canAdd}
            onClick={() =>
              append({
                type,
                playerId: playerOptions[0]?.value ?? '',
                matchesCount: type === 'LEI_DO_EX' ? 3 : undefined,
                terms: '',
              })
            }
            className={'border-dashed bg-transparent text-xs'}
          >
            <PlusIcon />
            {CLAUSE_TYPE_LABELS[type]}
          </Button>
        ))}
      </div>

      <FieldError errors={error ? [{ message: error }] : undefined} />
    </section>
  );
};
