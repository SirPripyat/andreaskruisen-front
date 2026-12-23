import { DicesIcon } from 'lucide-react';
import type {
  Control,
  FieldErrors,
  UseFieldArrayReturn,
} from 'react-hook-form';
import { Button } from '@/components/ui';
import type { MatchDetail } from '@/features/season/tournaments';
import type {
  MatchGoalRow,
  MatchGoalsFormValues,
} from '@/shared/features/tournaments';
import { SectionTitle } from '../../common';
import { LockedGoalsColumn } from './locked-goals-column';
import { TeamGoalsColumn } from './team-goals-column';

type GoalsSectionProps = {
  match: MatchDetail;
  control: Control<MatchGoalsFormValues>;
  homeArray: UseFieldArrayReturn<MatchGoalsFormValues, 'homeGoals'>;
  awayArray: UseFieldArrayReturn<MatchGoalsFormValues, 'awayGoals'>;
  homeRows: MatchGoalRow[];
  awayRows: MatchGoalRow[];
  errors: FieldErrors<MatchGoalsFormValues>;
  readOnly: boolean;
  canSimulate: boolean;
  isSimulating: boolean;
  isSaving: boolean;
  onSimulate: () => void;
};

// Gols dos dois times lado a lado, espelhando o placar.
export const GoalsSection = ({
  match,
  control,
  homeArray,
  awayArray,
  homeRows,
  awayRows,
  errors,
  readOnly,
  canSimulate,
  isSimulating,
  isSaving,
  onSimulate,
}: GoalsSectionProps) => (
  <section aria-labelledby={'sec-gols'} className={'flex flex-col gap-3.5'}>
    <SectionTitle id={'sec-gols'} title={'Gols'}>
      {canSimulate && (
        <Button
          type={'button'}
          variant={'outline'}
          size={'sm'}
          disabled={isSimulating || isSaving}
          onClick={onSimulate}
        >
          <DicesIcon />
          {isSimulating ? 'Simulando...' : 'Simular resultado'}
        </Button>
      )}
    </SectionTitle>

    <div className={'grid grid-cols-2 items-start gap-4'}>
      {readOnly ? (
        <>
          <LockedGoalsColumn team={match.homeTeam} goals={match.goals} />
          {match.awayTeam && (
            <LockedGoalsColumn team={match.awayTeam} goals={match.goals} />
          )}
        </>
      ) : (
        <>
          <TeamGoalsColumn
            team={match.homeTeam}
            fieldName={'homeGoals'}
            control={control}
            fieldArray={homeArray}
            rows={homeRows}
            errors={errors}
          />
          {match.awayTeam && (
            <TeamGoalsColumn
              team={match.awayTeam}
              fieldName={'awayGoals'}
              control={control}
              fieldArray={awayArray}
              rows={awayRows}
              errors={errors}
            />
          )}
        </>
      )}
    </div>
  </section>
);
