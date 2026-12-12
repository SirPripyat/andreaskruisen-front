import { AlertTriangleIcon } from 'lucide-react';
import type { GoalSide } from './goal-side';
import { ScoreStepper } from './score-stepper';

type PenaltiesStepperProps = {
  homeName: string;
  awayName: string;
  home: number;
  away: number;
  error?: string;
  onChange: (side: GoalSide, value: number) => void;
};

export const PenaltiesStepper = ({
  homeName,
  awayName,
  home,
  away,
  error,
  onChange,
}: PenaltiesStepperProps) => (
  <div
    className={
      'flex flex-col gap-3 rounded-2xl border border-warning/40 bg-warning-surface px-3 pt-3 pb-3.5'
    }
  >
    <p className={'flex items-center gap-2 font-semibold text-sm'}>
      <AlertTriangleIcon className={'size-4 shrink-0 text-warning'} />
      {'Empate no mata-mata: decida nos pênaltis'}
    </p>

    <div
      className={'grid grid-cols-[minmax(0,1fr)_1rem_minmax(0,1fr)] items-end'}
    >
      <div className={'flex min-w-0 flex-col items-center gap-1'}>
        <span className={'max-w-full truncate text-muted-foreground text-xs'}>
          {homeName}
        </span>
        <ScoreStepper
          size={'sm'}
          value={home}
          teamName={homeName}
          readOnly={false}
          onIncrement={() => onChange('home', home + 1)}
          onDecrement={() => onChange('home', Math.max(0, home - 1))}
        />
      </div>
      <span className={'pb-3 text-center text-muted-foreground'}>{'×'}</span>
      <div className={'flex min-w-0 flex-col items-center gap-1'}>
        <span className={'max-w-full truncate text-muted-foreground text-xs'}>
          {awayName}
        </span>
        <ScoreStepper
          size={'sm'}
          value={away}
          teamName={awayName}
          readOnly={false}
          onIncrement={() => onChange('away', away + 1)}
          onDecrement={() => onChange('away', Math.max(0, away - 1))}
        />
      </div>
    </div>

    {error && (
      <p className={'text-center font-semibold text-accent-hover text-sm'}>
        {error}
      </p>
    )}
  </div>
);
