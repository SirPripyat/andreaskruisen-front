import {
  Button,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from 'src/components/ui';
import { MatchGroupStandings } from './match-group-standings';
import { MatchScoreStrip } from './match-score-strip';
import { MatchStatusBar } from './match-status-bar';
import { PenaltiesField } from './penalties-field';
import { TeamGoalGroup } from './team-goal-group';
import { useRegisterMatchGoalsForm } from './use-register-match-goals-form';

type RegisterMatchGoalsDrawerProps = {
  tournamentId: string;
  matchId: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export const RegisterMatchGoalsDrawer = ({
  tournamentId,
  matchId,
  open,
  onOpenChange,
}: RegisterMatchGoalsDrawerProps) => {
  const {
    match,
    isPending,
    isSaving,
    isSimulating,
    form: {
      control,
      register,
      formState: { errors },
    },
    homeArray,
    awayArray,
    homeGoalsWatch,
    awayGoalsWatch,
    readOnly,
    isTiedKnockout,
    submit,
    simulate,
  } = useRegisterMatchGoalsForm({
    tournamentId,
    matchId,
    onSaved: () => onOpenChange(false),
  });

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="data-[side=right]:sm:max-w-2xl">
        <SheetHeader>
          <SheetTitle>
            {readOnly ? 'Detalhes da partida' : 'Registrar placar'}
          </SheetTitle>
          <SheetDescription>
            {readOnly
              ? 'Partida travada: a fase seguinte já foi gerada a partir dela ou o torneio já foi encerrado, então o placar não pode mais ser editado.'
              : 'Informe o placar e, pra cada gol, quem marcou e quem deu a assistência.'}
          </SheetDescription>

          {match && (
            <MatchStatusBar
              match={match}
              readOnly={readOnly}
              isSimulating={isSimulating}
              isSaving={isSaving}
              onSimulate={simulate}
            />
          )}
        </SheetHeader>

        {!isPending && match && (
          <form
            id="register-match-goals-form"
            onSubmit={submit}
            className="flex-1 overflow-y-auto px-4"
          >
            <MatchScoreStrip
              match={match}
              homeGoals={homeArray.fields.length}
              awayGoals={awayArray.fields.length}
              homeRows={homeGoalsWatch}
              awayRows={awayGoalsWatch}
              readOnly={readOnly}
            />

            {!readOnly && isTiedKnockout && (
              <div className="pt-4">
                <PenaltiesField
                  match={match}
                  register={register}
                  errors={errors}
                />
              </div>
            )}

            <div className="flex flex-col gap-4 pt-4 pb-2">
              <TeamGoalGroup
                side="home"
                team={match.homeTeam}
                fieldName="homeGoals"
                control={control}
                fieldArray={homeArray}
                liveRows={homeGoalsWatch}
                errors={errors}
                readOnly={readOnly}
              />
              {match.awayTeam && (
                <TeamGoalGroup
                  side="away"
                  team={match.awayTeam}
                  fieldName="awayGoals"
                  control={control}
                  fieldArray={awayArray}
                  liveRows={awayGoalsWatch}
                  errors={errors}
                  readOnly={readOnly}
                />
              )}
            </div>

            <MatchGroupStandings tournamentId={tournamentId} match={match} />
          </form>
        )}

        <SheetFooter className="flex-row justify-end">
          <Button
            type="button"
            variant="ghost"
            onClick={() => onOpenChange(false)}
          >
            {readOnly ? 'Fechar' : 'Cancelar'}
          </Button>

          {!readOnly && (
            <Button
              type="submit"
              form="register-match-goals-form"
              className="w-fit"
              disabled={isPending || isSaving || isSimulating}
            >
              {isSaving ? 'Salvando...' : 'Salvar placar'}
            </Button>
          )}
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};
