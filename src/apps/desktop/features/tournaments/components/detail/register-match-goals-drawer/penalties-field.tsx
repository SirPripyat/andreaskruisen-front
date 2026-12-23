import { AlertTriangleIcon, CircleAlertIcon } from 'lucide-react';
import type { UseFormRegister, UseFormSetValue } from 'react-hook-form';
import { cn } from '@/lib';
import type { MatchGoalsFormValues } from '@/shared/features/tournaments';
import { PenaltyStepper } from './penalty-stepper';

type PenaltiesFieldProps = {
  homeTeamName: string;
  awayTeamName: string;
  register: UseFormRegister<MatchGoalsFormValues>;
  setValue: UseFormSetValue<MatchGoalsFormValues>;
  penalties: MatchGoalsFormValues['penalties'];
  error?: string;
};

// Pênaltis colados no placar quando o mata-mata termina empatado.
export const PenaltiesField = ({
  homeTeamName,
  awayTeamName,
  register,
  setValue,
  penalties,
  error,
}: PenaltiesFieldProps) => {
  const home = penalties?.homeScore ?? '';
  const away = penalties?.awayScore ?? '';
  const isDecided = home !== '' && away !== '' && Number(home) !== Number(away);

  return (
    <fieldset
      aria-describedby={error ? 'penalties-error' : undefined}
      className={cn(
        'flex flex-col gap-3.5 border-t px-6 pt-4.5 pb-5',
        error ? 'border-accent/35 bg-accent/7' : 'border-value/30 bg-value/7',
      )}
    >
      <legend className={'mb-3.5 flex items-center gap-2'}>
        <AlertTriangleIcon
          aria-hidden={'true'}
          className={cn('size-4', error ? 'text-critical' : 'text-value')}
        />
        <span className={'font-semibold text-sm'}>{'Empate no mata-mata'}</span>
        <span className={'text-[13px] text-muted-foreground'}>
          {'· decida nos pênaltis'}
        </span>
      </legend>

      <div
        className={
          'grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-5'
        }
      >
        <PenaltyStepper
          id={'penalties-home-score'}
          teamName={homeTeamName}
          value={home}
          isWinner={isDecided && Number(home) > Number(away)}
          isInvalid={!!error}
          register={register('penalties.homeScore')}
          onChange={(value) =>
            setValue('penalties.homeScore', value, {
              shouldValidate: !!error,
            })
          }
        />
        <span
          className={
            'font-mono font-semibold text-[11px] text-muted-foreground uppercase tracking-[0.12em]'
          }
        >
          {'Pên.'}
        </span>
        <PenaltyStepper
          id={'penalties-away-score'}
          teamName={awayTeamName}
          value={away}
          isWinner={isDecided && Number(away) > Number(home)}
          isInvalid={!!error}
          register={register('penalties.awayScore')}
          onChange={(value) =>
            setValue('penalties.awayScore', value, {
              shouldValidate: !!error,
            })
          }
          className={'justify-end'}
        />
      </div>

      {error && (
        <span
          id={'penalties-error'}
          className={
            'flex items-center justify-center gap-1.5 font-medium text-critical text-xs'
          }
        >
          <CircleAlertIcon aria-hidden={'true'} className={'size-3.5'} />
          {error}
        </span>
      )}
    </fieldset>
  );
};
