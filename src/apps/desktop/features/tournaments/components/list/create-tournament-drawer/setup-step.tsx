import { FieldError, Input } from '@/components';
import { TOURNAMENT_FORMATS } from '@/features/season/tournaments';
import type { useCreateTournamentForm } from '@/shared/features/tournaments';
import { FormatCard } from './format-card';

type SetupStepProps = {
  wizard: ReturnType<typeof useCreateTournamentForm>;
};

export const SetupStep = ({ wizard }: SetupStepProps) => {
  const { register, errors, format, changeFormat } = wizard;

  return (
    <div className={'flex flex-col gap-8'}>
      <div className={'flex flex-col gap-2.5'}>
        <label
          htmlFor={'tournament-name'}
          className={'font-semibold text-[13px]'}
        >
          {'Nome do torneio'}
        </label>
        <Input
          id={'tournament-name'}
          type={'text'}
          autoFocus={true}
          placeholder={'ex.: Copa Andreaskruisen 2026'}
          aria-invalid={!!errors.name}
          className={
            'h-14 rounded-xl bg-background px-4.5 font-semibold text-lg md:text-lg'
          }
          {...register('name')}
        />
        {errors.name ? (
          <FieldError errors={[errors.name]} />
        ) : (
          <span className={'text-muted-foreground text-xs'}>
            {
              'Aparece na lista de torneios, na classificação e no Hall da Fama.'
            }
          </span>
        )}
      </div>

      <fieldset className={'flex flex-col gap-3'}>
        <legend className={'mb-3 font-semibold text-[13px]'}>
          {'Formato'}
        </legend>
        <div className={'grid grid-cols-2 gap-3'}>
          {TOURNAMENT_FORMATS.map((item) => (
            <FormatCard
              key={item}
              format={item}
              selected={item === format}
              onSelect={() => changeFormat(item)}
            />
          ))}
        </div>
      </fieldset>
    </div>
  );
};
