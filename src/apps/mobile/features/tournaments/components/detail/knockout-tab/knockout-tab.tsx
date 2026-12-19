import { DicesIcon, TrophyIcon } from 'lucide-react';
import { useState } from 'react';
import { SectionTitle } from '@/apps/mobile/components';
import { FilterChips, TeamCrest } from '@/components';
import { Button, Skeleton } from '@/components/ui';
import {
  getShortPhaseName,
  type Tournament,
} from '@/features/season/tournaments';
import {
  SimulateMatchesDialog,
  useSimulateMatchesDialog,
  useTournamentBracket,
} from '@/shared/features/tournaments';
import {
  getDefaultRoundIndex,
  isProjectedRound,
  pendingMatchIds,
  roundMatches,
} from '../../../utils';
import { SlotCard } from './slot-card';

type KnockoutTabProps = {
  tournament: Tournament;
  onRegisterGoals: (matchId: string) => void;
};

export const KnockoutTab = ({
  tournament,
  onRegisterGoals,
}: KnockoutTabProps) => {
  const { rounds, isPending } = useTournamentBracket(tournament.id);
  const simulate = useSimulateMatchesDialog(tournament.id);

  // null = segue a rodada "atual"; só fixa depois que a pessoa troca de fase.
  const [manualIndex, setManualIndex] = useState<number | null>(null);

  const defaultIndex = getDefaultRoundIndex(rounds);
  const allMatches = rounds.flatMap(roundMatches);

  if (isPending)
    return (
      <div className={'flex flex-col gap-2.5'}>
        <Skeleton className={'h-8 w-64 rounded-full'} />
        <Skeleton className={'h-28 w-full rounded-2xl'} />
        <Skeleton className={'h-28 w-full rounded-2xl'} />
      </div>
    );

  if (rounds.length === 0)
    return (
      <p className={'text-center text-muted-foreground text-sm'}>
        {'O mata-mata aparece quando a fase de grupos terminar.'}
      </p>
    );

  const activeIndex = Math.min(manualIndex ?? defaultIndex, rounds.length - 1);
  const activeRound = rounds[activeIndex];
  const nextRound = rounds[activeIndex + 1];
  const activeMatches = roundMatches(activeRound);
  const playedCount = activeMatches.filter(
    (match) => match.homeScore !== null,
  ).length;
  const pendingIds = pendingMatchIds(activeRound);
  const byes = activeRound.slots.flatMap((slot) =>
    slot.kind === 'bye' ? [slot] : [],
  );
  const champion = tournament.finishedAt ? tournament.champion : null;

  return (
    <div className={'flex flex-col gap-6'}>
      <FilterChips
        ariaLabel={'Fases do mata-mata'}
        value={String(activeIndex)}
        onChange={(value) => setManualIndex(Number(value))}
        options={rounds.map((round, index) => {
          const matches = roundMatches(round);
          const played = matches.filter(
            (match) => match.homeScore !== null,
          ).length;

          return {
            value: String(index),
            label: (
              <>
                {getShortPhaseName(round.name)}
                {matches.length > 0 && (
                  <span className={'font-mono text-[10.5px] opacity-70'}>
                    {played}/{matches.length}
                  </span>
                )}
              </>
            ),
          };
        })}
        className={'-mx-4 px-4'}
      />

      {champion && (
        <article
          className={
            'flex flex-col items-center gap-2 rounded-2xl border border-value/45 bg-warning-surface/60 px-4 pt-5 pb-4 text-center'
          }
        >
          <TeamCrest size={'xl'} crestUrl={champion.crestUrl} />
          <span
            className={
              'inline-flex items-center gap-1.5 font-mono font-semibold text-[10px] text-value uppercase tracking-widest'
            }
          >
            <TrophyIcon className={'size-3.5'} />
            {'Campeão'}
          </span>
          <span
            className={
              'font-display font-extrabold text-3xl uppercase leading-none'
            }
          >
            {champion.name}
          </span>
          {champion.owner && (
            <span className={'text-muted-foreground text-sm'}>
              {champion.owner.name}
            </span>
          )}
        </article>
      )}

      {byes.length > 0 && (
        <section className={'flex flex-col gap-2.5'}>
          <SectionTitle title={'Avançam direto'} count={byes.length} />
          <div className={'grid grid-cols-2 gap-2'}>
            {byes.map((slot) => (
              <div
                key={slot.key}
                className={
                  'flex min-w-0 items-center gap-2 rounded-xl border px-3 py-2.5'
                }
              >
                {slot.side.team ? (
                  <TeamCrest size={'sm'} crestUrl={slot.side.team.crestUrl} />
                ) : (
                  <span
                    className={
                      'size-6 shrink-0 rounded-full border border-border-strong border-dashed'
                    }
                  />
                )}
                <span className={'truncate font-semibold text-[13px]'}>
                  {slot.side.team?.name ?? slot.side.label}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className={'flex flex-col gap-2.5'}>
        <SectionTitle
          title={activeRound.name}
          count={
            activeMatches.length > 0
              ? `${playedCount}/${activeMatches.length}`
              : 'a definir'
          }
          trailing={
            pendingIds.length > 0 && (
              <Button
                variant={'unstyled'}
                type={'button'}
                onClick={() => simulate.openDialog(pendingIds)}
                className={
                  'inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border border-border-strong px-3 font-semibold text-xs active:bg-muted'
                }
              >
                <DicesIcon className={'size-3.5'} />
                {`Simular (${pendingIds.length})`}
              </Button>
            )
          }
        />

        {activeRound.slots.map((slot) => (
          <SlotCard
            key={slot.key}
            slot={slot}
            roundName={activeRound.name}
            isFinal={activeRound.isFinal}
            onRegisterGoals={onRegisterGoals}
          />
        ))}
      </section>

      {nextRound && isProjectedRound(nextRound) && (
        <section className={'flex flex-col gap-2.5'}>
          <SectionTitle
            title={nextRound.name}
            count={'a definir'}
            muted={true}
          />
          {nextRound.slots.map((slot) => (
            <SlotCard
              key={slot.key}
              slot={slot}
              roundName={nextRound.name}
              isFinal={nextRound.isFinal}
              onRegisterGoals={onRegisterGoals}
            />
          ))}
        </section>
      )}

      <SimulateMatchesDialog
        open={simulate.isOpen}
        onOpenChange={simulate.handleOpenChange}
        matchIds={simulate.dialogIds}
        matches={allMatches}
        isPending={simulate.isPending}
        onConfirm={simulate.confirm}
      />
    </div>
  );
};
