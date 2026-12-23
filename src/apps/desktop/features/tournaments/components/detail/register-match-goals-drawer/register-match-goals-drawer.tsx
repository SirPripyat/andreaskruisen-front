import { CheckIcon } from 'lucide-react';
import { useWatch } from 'react-hook-form';
import { Button, Sheet, SheetContent, SheetFooter } from '@/components/ui';
import { useMatchHeadToHead } from '@/features/season/tournaments';
import { cn } from '@/lib';
import { useRegisterMatchGoalsForm } from '@/shared/features/tournaments';
import {
  getMatchFootStatus,
  getMatchKicker,
  getPenaltyWinnerName,
} from '../../../utils';
import { GoalsSection } from './goals-section';
import { HeadToHeadSection } from './head-to-head-section';
import { LiveStandingsCard } from './live-standings-card';
import { LockedNotice } from './locked-notice';
import { MatchDrawerHeader } from './match-drawer-header';
import { MatchDrawerSkeleton } from './match-drawer-skeleton';
import { MatchFootStatus } from './match-foot-status';
import { MatchLoadError } from './match-load-error';
import { MatchScoreboard } from './match-scoreboard';

const FORM_ID = 'register-match-goals-form';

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
    isError,
    refetch,
    isSaving,
    isSimulating,
    form,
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
  const { data: headToHead, isPending: isHeadToHeadPending } =
    useMatchHeadToHead(
      tournamentId,
      match?.awayTeam ? (matchId ?? undefined) : undefined,
    );
  const {
    control,
    setValue,
    formState: { errors, submitCount },
  } = form;
  const penalties = useWatch({ control, name: 'penalties' });

  // Mata-mata não tem classificação: o drawer fica estreito e o
  // retrospecto desce pra baixo dos gols.
  const hasSidebar = match?.phaseType !== 'KNOCKOUT';
  const homeCount = homeArray.fields.length;
  const awayCount = awayArray.fields.length;
  const penaltyWinnerName =
    isTiedKnockout && match
      ? getPenaltyWinnerName({
          penalties,
          homeTeamName: match.homeTeam.name,
          awayTeamName: match.awayTeam?.name,
        })
      : null;
  const scorerErrorCount = [errors.homeGoals, errors.awayGoals].reduce(
    (total, list) =>
      total +
      (Array.isArray(list) ? list.filter((row) => row?.scorerId).length : 0),
    0,
  );
  const penaltyErrorCount = errors.penalties ? 1 : 0;

  const footStatus =
    match && !readOnly
      ? getMatchFootStatus({
          errorCount:
            submitCount > 0 ? scorerErrorCount + penaltyErrorCount : 0,
          missingScorers: [...homeGoalsWatch, ...awayGoalsWatch].filter(
            (row) => !row.scorerId,
          ).length,
          goalsCount: homeCount + awayCount,
          penaltyWinnerName,
          isTiedKnockout,
        })
      : null;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        showCloseButton={false}
        className={cn(
          'gap-0 bg-surface data-[side=right]:sm:w-full',
          hasSidebar
            ? 'data-[side=right]:sm:max-w-280'
            : 'data-[side=right]:sm:max-w-190',
        )}
      >
        <MatchDrawerHeader
          kicker={isError ? 'Partida' : getMatchKicker(match)}
          title={readOnly ? 'Detalhes da partida' : 'Registrar placar'}
          playedAt={readOnly ? (match?.playedAt ?? null) : null}
          isLoading={isPending && !isError}
        />

        {isPending && !isError && <MatchDrawerSkeleton />}
        {isError && <MatchLoadError onRetry={() => refetch()} />}

        {match && (
          <form
            id={FORM_ID}
            onSubmit={submit}
            className={cn(
              'min-h-0 flex-1 overflow-y-auto px-10 py-7',
              hasSidebar &&
                'grid grid-cols-[minmax(0,1fr)_20rem] items-start gap-10',
            )}
          >
            <div className={'flex min-w-0 flex-col gap-6'}>
              {readOnly && <LockedNotice />}
              <MatchScoreboard
                match={match}
                homeGoals={homeCount}
                awayGoals={awayCount}
                homeRows={homeGoalsWatch}
                awayRows={awayGoalsWatch}
                readOnly={readOnly}
                showPenalties={!readOnly && isTiedKnockout}
                register={form.register}
                setValue={setValue}
                penalties={penalties}
                penaltiesError={
                  submitCount > 0
                    ? (errors.penalties?.awayScore?.message ??
                      errors.penalties?.homeScore?.message ??
                      errors.penalties?.message)
                    : undefined
                }
              />
              <GoalsSection
                match={match}
                control={control}
                homeArray={homeArray}
                awayArray={awayArray}
                homeRows={homeGoalsWatch}
                awayRows={awayGoalsWatch}
                errors={errors}
                readOnly={readOnly}
                canSimulate={!match.playedAt && !readOnly}
                isSimulating={isSimulating}
                isSaving={isSaving}
                onSimulate={simulate}
              />
              {!hasSidebar && match.awayTeam && (
                <HeadToHeadSection
                  layout={'wide'}
                  homeTeam={match.homeTeam}
                  awayTeam={match.awayTeam}
                  headToHead={headToHead}
                  isPending={isHeadToHeadPending}
                  excludesThisMatch={!!match.playedAt}
                />
              )}
            </div>

            {hasSidebar && (
              <aside className={'sticky top-0 flex flex-col gap-6'}>
                <LiveStandingsCard
                  tournamentId={tournamentId}
                  match={match}
                  homeGoals={homeCount}
                  awayGoals={awayCount}
                  readOnly={readOnly}
                />
                {match.awayTeam && (
                  <HeadToHeadSection
                    layout={'stacked'}
                    homeTeam={match.homeTeam}
                    awayTeam={match.awayTeam}
                    headToHead={headToHead}
                    isPending={isHeadToHeadPending}
                    excludesThisMatch={!!match.playedAt}
                  />
                )}
              </aside>
            )}
          </form>
        )}

        <SheetFooter
          className={
            'mt-0 flex-row items-center justify-between gap-4 border-t px-10 py-4'
          }
        >
          {footStatus ? (
            <MatchFootStatus tone={footStatus.tone} text={footStatus.text} />
          ) : (
            <span />
          )}

          {readOnly || isError ? (
            <Button
              type={'button'}
              variant={readOnly ? 'outline' : 'ghost'}
              onClick={() => onOpenChange(false)}
            >
              {'Fechar'}
            </Button>
          ) : (
            <div className={'flex shrink-0 items-center gap-2'}>
              <Button
                type={'button'}
                variant={'ghost'}
                className={'text-muted-foreground'}
                onClick={() => onOpenChange(false)}
              >
                {'Cancelar'}
              </Button>
              <Button
                type={'submit'}
                form={FORM_ID}
                disabled={isPending || isSaving || isSimulating}
              >
                <CheckIcon />
                {isSaving ? 'Salvando...' : 'Salvar placar'}
              </Button>
            </div>
          )}
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};
