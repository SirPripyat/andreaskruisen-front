import { DicesIcon, TrophyIcon } from 'lucide-react';
import { useMemo, useState } from 'react';
import { SectionTitle, TeamCrest } from '@/apps/mobile/components';
import { FilterChips } from '@/components';
import { Skeleton } from '@/components/ui';
import {
  type BracketRound,
  type BracketSlot,
  type MatchListItem,
  SimulateMatchesDialog,
  type Tournament,
  useTournamentBracket,
} from '@/features/season/tournaments';
import { useSimulateMatchesDialog } from '../../hooks';
import { getShortPhaseName } from '../../utils';
import { DetailMatchCard } from './detail-match-card';
import { ProjectedMatchCard } from './projected-match-card';

const roundMatches = (round: BracketRound): MatchListItem[] =>
  round.slots.flatMap((slot) => (slot.kind === 'match' ? [slot.match] : []));

const pendingMatchIds = (round: BracketRound): string[] =>
  roundMatches(round)
    .filter((match) => match.homeScore === null && !match.locked)
    .map((match) => match.id);

const isProjectedRound = (round: BracketRound) =>
  roundMatches(round).length === 0;

type SlotCardProps = {
  slot: BracketSlot;
  roundName: string;
  isFinal: boolean;
  onRegisterGoals: (matchId: string) => void;
};

const SlotCard = ({
  slot,
  roundName,
  isFinal,
  onRegisterGoals,
}: SlotCardProps) => {
  if (slot.kind === 'bye') return null;

  if (slot.kind === 'projected')
    return <ProjectedMatchCard home={slot.home} away={slot.away} />;

  return (
    <DetailMatchCard
      match={slot.match}
      tag={getShortPhaseName(roundName)}
      isKnockout={true}
      isFinal={isFinal}
      onRegisterGoals={onRegisterGoals}
    />
  );
};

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

  // Rodada com jogo pendente; senão a última já gerada pelo back.
  const defaultIndex = useMemo(() => {
    const pendingIndex = rounds.findIndex(
      (round) => pendingMatchIds(round).length > 0,
    );
    if (pendingIndex !== -1) return pendingIndex;

    return rounds.reduce(
      (last, round, index) => (isProjectedRound(round) ? last : index),
      0,
    );
  }, [rounds]);

  const allMatches = useMemo(() => rounds.flatMap(roundMatches), [rounds]);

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
          <TeamCrest crestUrl={champion.crestUrl} className={'size-14'} />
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
                  <TeamCrest
                    crestUrl={slot.side.team.crestUrl}
                    className={'size-6'}
                  />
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
              <button
                type={'button'}
                onClick={() => simulate.openDialog(pendingIds)}
                className={
                  'inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border border-border-strong px-3 font-semibold text-xs active:bg-muted'
                }
              >
                <DicesIcon className={'size-3.5'} />
                {`Simular (${pendingIds.length})`}
              </button>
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
