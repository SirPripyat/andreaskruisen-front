import { DicesIcon, LockIcon } from 'lucide-react';
import { useState } from 'react';
import { useWatch } from 'react-hook-form';
import {
  BottomSheet,
  BottomSheetFooter,
  BottomSheetHeader,
} from '@/apps/mobile/components';
import { Button, SheetClose, Skeleton } from '@/components/ui';
import type { MatchDetail } from '@/features/season/tournaments';
import { cn } from '@/lib';
import {
  MatchGroupStandings,
  useRegisterMatchGoalsForm,
} from '@/shared/features/tournaments';
import { GoalPlayerPicker } from './goal-player-picker';
import { GOAL_FIELD, type GoalSide, type PickerTarget } from './goal-side';
import { MatchScoreboard } from './match-scoreboard';
import { PenaltiesStepper } from './penalties-stepper';
import { TeamGoalsSection } from './team-goals-section';

const FORM_ID = 'mobile-register-match-goals-form';
const SIDES: GoalSide[] = ['home', 'away'];

const getMatchMeta = (match: MatchDetail) => {
  if (match.phaseType === 'KNOCKOUT') return 'Mata-mata';
  if (!match.groupLabel) return 'Fase de grupos';

  return match.round
    ? `Grupo ${match.groupLabel} · Rodada ${match.round}`
    : `Grupo ${match.groupLabel}`;
};

type RegisterMatchGoalsSheetProps = {
  tournamentId: string;
  matchId: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

// Registro de placar no app mobile: mesma regra/envio do drawer do desktop
// (useRegisterMatchGoalsForm), mas o placar é dirigido por steppers e cada
// gol é preenchido num seletor em tela cheia (autor → assistência) que já
// pula pro próximo gol sem autor.
export const RegisterMatchGoalsSheet = ({
  tournamentId,
  matchId,
  open,
  onOpenChange,
}: RegisterMatchGoalsSheetProps) => {
  // Alvo e visibilidade separados: o alvo continua montado enquanto o
  // seletor anima a saída.
  const [pickerTarget, setPickerTarget] = useState<PickerTarget | null>(null);
  const [pickerOpen, setPickerOpen] = useState(false);

  const {
    match,
    isPending,
    isSaving,
    isSimulating,
    form: {
      control,
      setValue,
      getValues,
      formState: { errors, isSubmitted },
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
  const penalties = useWatch({ control, name: 'penalties' });

  const arrays = { home: homeArray, away: awayArray };
  const rows = { home: homeGoalsWatch, away: awayGoalsWatch };
  const homeScore = homeArray.fields.length;
  const awayScore = awayArray.fields.length;
  const totalGoals = homeScore + awayScore;
  const missingCount = [...homeGoalsWatch, ...awayGoalsWatch].filter(
    (row) => !row?.scorerId,
  ).length;

  const openPicker = (target: PickerTarget) => {
    setPickerTarget(target);
    setPickerOpen(true);
  };

  const findFirstMissing = () => {
    const values = getValues();

    for (const side of SIDES) {
      const index = values[GOAL_FIELD[side]].findIndex((row) => !row.scorerId);
      if (index !== -1) return { side, index };
    }

    return null;
  };

  const setGoalField = (
    side: GoalSide,
    index: number,
    key: 'scorerId' | 'assistId',
    value: string,
  ) =>
    setValue(`${GOAL_FIELD[side]}.${index}.${key}` as const, value, {
      shouldDirty: true,
      shouldValidate: isSubmitted,
    });

  const addGoal = (side: GoalSide) => {
    const index = arrays[side].fields.length;
    arrays[side].append({ scorerId: '', assistId: '' }, { shouldFocus: false });
    openPicker({ side, index, step: 'scorer', jumped: false });
  };

  const removeGoal = (side: GoalSide, index: number) => {
    arrays[side].remove(index);
    setPickerOpen(false);
  };

  const removeLastGoal = (side: GoalSide) => {
    const count = arrays[side].fields.length;
    if (count === 0) return;
    removeGoal(side, count - 1);
  };

  const pickScorer = (playerId: string) => {
    if (!pickerTarget) return;
    const { side, index } = pickerTarget;
    setGoalField(side, index, 'scorerId', playerId);
    if (getValues(`${GOAL_FIELD[side]}.${index}.assistId`) === playerId)
      setGoalField(side, index, 'assistId', '');
    setPickerTarget({ ...pickerTarget, step: 'assist', jumped: false });
  };

  const pickAssist = (playerId: string) => {
    if (!pickerTarget) return;
    setGoalField(pickerTarget.side, pickerTarget.index, 'assistId', playerId);
    const next = findFirstMissing();
    if (!next) {
      setPickerOpen(false);
      return;
    }
    setPickerTarget({ ...next, step: 'scorer', jumped: true });
  };

  const completeMissing = () => {
    const next = findFirstMissing();
    if (next) openPicker({ ...next, step: 'scorer', jumped: false });
  };

  const changePenalty = (side: GoalSide, value: number) => {
    const current = getValues('penalties');
    setValue(
      'penalties',
      {
        homeScore:
          side === 'home' ? String(value) : (current?.homeScore ?? '0'),
        awayScore:
          side === 'away' ? String(value) : (current?.awayScore ?? '0'),
      },
      { shouldDirty: true, shouldValidate: isSubmitted },
    );
  };

  const penaltyError =
    errors.penalties?.message ??
    errors.penalties?.homeScore?.message ??
    errors.penalties?.awayScore?.message;

  const pickerTeam =
    pickerTarget && match
      ? pickerTarget.side === 'home'
        ? match.homeTeam
        : match.awayTeam
      : null;
  const pickerRow = pickerTarget
    ? rows[pickerTarget.side][pickerTarget.index]
    : undefined;

  return (
    <BottomSheet size={'tall'} open={open} onOpenChange={onOpenChange}>
      <BottomSheetHeader
        title={readOnly ? 'Detalhes da partida' : 'Registrar placar'}
        description={match ? getMatchMeta(match) : 'Carregando partida...'}
      />

      {(isPending || !match) && (
        <div className={'flex flex-col gap-3 px-4 py-3'}>
          <Skeleton className={'h-44 rounded-2xl'} />
          <Skeleton className={'h-28 rounded-2xl'} />
          <Skeleton className={'h-28 rounded-2xl'} />
        </div>
      )}

      {!isPending && match && (
        <form
          id={FORM_ID}
          onSubmit={submit}
          className={
            'flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto px-4 py-3'
          }
        >
          <MatchScoreboard
            match={match}
            homeScore={homeScore}
            awayScore={awayScore}
            homeRows={homeGoalsWatch}
            awayRows={awayGoalsWatch}
            readOnly={readOnly}
            onAdd={addGoal}
            onRemoveLast={removeLastGoal}
          />

          {readOnly && (
            <p
              className={
                'flex items-start gap-2 rounded-xl bg-muted/60 px-3 py-2.5 text-muted-foreground text-xs leading-relaxed'
              }
            >
              <LockIcon className={'mt-0.5 size-3.5 shrink-0'} />
              {
                'Partida travada: a fase seguinte já foi gerada a partir dela ou o torneio já foi encerrado, então o placar não pode mais ser editado.'
              }
            </p>
          )}

          {!readOnly && isTiedKnockout && match.awayTeam && (
            <PenaltiesStepper
              homeName={match.homeTeam.name}
              awayName={match.awayTeam.name}
              home={Number(penalties?.homeScore ?? 0) || 0}
              away={Number(penalties?.awayScore ?? 0) || 0}
              error={penaltyError}
              onChange={changePenalty}
            />
          )}

          {match.awayTeam && (
            <TeamGoalsSection
              side={'away'}
              team={match.awayTeam}
              fieldIds={awayArray.fields.map((field) => field.id)}
              rows={awayGoalsWatch}
              readOnly={readOnly}
              showErrors={isSubmitted}
              onEdit={(index) =>
                openPicker({
                  side: 'away',
                  index,
                  step: 'scorer',
                  jumped: false,
                })
              }
              onRemove={(index) => removeGoal('away', index)}
              onAdd={() => addGoal('away')}
            />
          )}

          <MatchGroupStandings tournamentId={tournamentId} match={match} />
        </form>
      )}

      <BottomSheetFooter className={'flex-col gap-1.5 pt-2'}>
        {!readOnly && totalGoals > 0 && (
          <div
            className={cn(
              'flex min-h-9 items-center justify-between pl-1 font-medium text-[13px]',
              missingCount > 0 ? 'text-warning' : 'text-success',
            )}
          >
            <span>
              {missingCount === 0
                ? 'Todos os gols têm autor'
                : missingCount === 1
                  ? '1 gol sem autor'
                  : `${missingCount} gols sem autor`}
            </span>
            {missingCount > 0 && (
              <Button
                type={'button'}
                variant={'ghost'}
                className={'h-9 text-accent'}
                onClick={completeMissing}
              >
                {'Completar'}
              </Button>
            )}
          </div>
        )}

        <div className={'flex gap-2'}>
          {readOnly ? (
            <SheetClose
              render={
                <Button
                  type={'button'}
                  variant={'outline'}
                  className={'h-12 flex-1 rounded-xl text-[15px]'}
                />
              }
            >
              {'Fechar'}
            </SheetClose>
          ) : (
            <>
              {match && !match.playedAt && (
                <Button
                  type={'button'}
                  variant={'outline'}
                  className={'ml-auto h-12 rounded-xl px-4 text-[15px]'}
                  disabled={isSimulating || isSaving}
                  onClick={simulate}
                >
                  <DicesIcon />
                  {isSimulating ? 'Simulando...' : 'Simular'}
                </Button>
              )}
              <Button
                type={'submit'}
                form={FORM_ID}
                className={'h-12 rounded-xl px-5 text-[15px]'}
                disabled={isPending || isSaving || isSimulating}
              >
                {isSaving
                  ? 'Salvando...'
                  : `Salvar ${homeScore} × ${awayScore}`}
              </Button>
            </>
          )}
        </div>
      </BottomSheetFooter>

      {pickerTarget && pickerTeam && (
        <GoalPlayerPicker
          open={pickerOpen}
          side={pickerTarget.side}
          team={pickerTeam}
          goalNumber={pickerTarget.index + 1}
          goalsCount={arrays[pickerTarget.side].fields.length}
          step={pickerTarget.step}
          jumped={pickerTarget.jumped}
          scorerId={pickerRow?.scorerId ?? ''}
          assistId={pickerRow?.assistId ?? ''}
          onPickScorer={pickScorer}
          onPickAssist={pickAssist}
          onBack={() =>
            setPickerTarget({
              ...pickerTarget,
              step: 'scorer',
              jumped: false,
            })
          }
          onClose={() => setPickerOpen(false)}
        />
      )}
    </BottomSheet>
  );
};
