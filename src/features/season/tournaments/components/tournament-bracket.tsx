import { ChevronLeftIcon, ChevronRightIcon, DicesIcon } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useParams } from 'react-router';
import { toast } from 'sonner';
import { Button } from '@/components/ui';
import { useIsMobile } from '@/hooks';
import { cn } from '@/lib';
import {
  useBracketConnectors,
  useSimulateMatchesBulk,
  useTournamentBracket,
} from '../hooks';
import type { BracketRound, BracketSlot, MatchListItem } from '../types';
import { MatchCard } from './match-card/match-card';
import { MatchCardProjected } from './match-card/match-card-projected';
import { SimulateMatchesDialog } from './simulate-matches-dialog';

const roundMatches = (round: BracketRound): MatchListItem[] =>
  round.slots.flatMap((slot) => (slot.kind === 'match' ? [slot.match] : []));

const pendingMatchIds = (round: BracketRound): string[] =>
  roundMatches(round)
    .filter((match) => match.homeScore === null)
    .map((match) => match.id);

type BracketSlotCardProps = {
  slot: BracketSlot;
  isFinal: boolean;
  cardRef?: (el: HTMLDivElement | null) => void;
  onRegisterGoals?: (matchId: string) => void;
};

const BracketSlotCard = ({
  slot,
  isFinal,
  cardRef,
  onRegisterGoals,
}: BracketSlotCardProps) => {
  if (slot.kind === 'bye') return null;

  if (slot.kind === 'projected')
    return (
      <MatchCardProjected
        home={slot.home}
        away={slot.away}
        isFinal={isFinal}
        cardRef={cardRef}
      />
    );

  return (
    <MatchCard
      match={slot.match}
      isFinal={isFinal}
      cardRef={cardRef}
      onRegisterGoals={onRegisterGoals}
    />
  );
};

type TournamentBracketProps = {
  onRegisterGoals?: (matchId: string) => void;
};

export const TournamentBracket = ({
  onRegisterGoals,
}: TournamentBracketProps) => {
  const { id } = useParams<{ id: string }>();
  const { rounds } = useTournamentBracket(id);
  const { containerRef, paths, svgSize, registerCardRef } =
    useBracketConnectors(rounds);
  const isMobile = useIsMobile();

  const [dialogIds, setDialogIds] = useState<string[] | null>(null);
  const { mutate: simulateMatches, isPending: isSimulating } =
    useSimulateMatchesBulk(id);

  const allMatches = useMemo(() => rounds.flatMap(roundMatches), [rounds]);

  const handleSimulatePending = (matchIds: string[]) => {
    if (matchIds.length === 0) return;
    setDialogIds(matchIds);
  };

  const handleConfirmSimulate = () => {
    if (!dialogIds) return;

    simulateMatches(dialogIds, {
      onSuccess: ({ simulatedMatchIds, skipped }) => {
        setDialogIds(null);

        if (skipped.length === 0) {
          toast.success(
            `${simulatedMatchIds.length} ${simulatedMatchIds.length > 1 ? 'partidas simuladas' : 'partida simulada'} com sucesso.`,
          );
          return;
        }

        toast.success(
          `${simulatedMatchIds.length} ${simulatedMatchIds.length > 1 ? 'partidas simuladas' : 'partida simulada'}. ${skipped.length} já ${skipped.length > 1 ? 'tinham' : 'tinha'} placar e ${skipped.length > 1 ? 'foram ignoradas' : 'foi ignorada'}.`,
        );
      },
    });
  };

  // null = segue a rodada "atual" calculada automaticamente; só passa a
  // fixar um índice depois que a pessoa navega manualmente pelo carrossel.
  const [manualStageIndex, setManualStageIndex] = useState<number | null>(null);

  // Rodada com partida pendente; senão a última já gerada pelo back (as
  // projetadas ainda não têm o que mostrar).
  const defaultStageIndex = useMemo(() => {
    const pendingRoundIndex = rounds.findIndex(
      (round) => pendingMatchIds(round).length > 0,
    );
    if (pendingRoundIndex !== -1) return pendingRoundIndex;

    const lastGeneratedIndex = rounds.reduce(
      (last, round, index) => (roundMatches(round).length > 0 ? index : last),
      0,
    );
    return lastGeneratedIndex;
  }, [rounds]);

  const stageIndex = manualStageIndex ?? defaultStageIndex;
  const activeRound = rounds[stageIndex];
  const pendingInActiveRound = activeRound ? pendingMatchIds(activeRound) : [];

  if (rounds.length === 0)
    return (
      <p className={'text-center text-muted-foreground text-sm'}>
        Nenhuma fase de mata-mata neste torneio.
      </p>
    );

  const simulateDialog = (
    <SimulateMatchesDialog
      open={!!dialogIds}
      onOpenChange={(open) => !open && setDialogIds(null)}
      matchIds={dialogIds ?? []}
      matches={allMatches}
      isPending={isSimulating}
      onConfirm={handleConfirmSimulate}
    />
  );

  if (isMobile)
    return (
      <div className={'flex flex-col gap-3'}>
        <span className={'font-medium text-muted-foreground text-xs uppercase'}>
          Chaveamento
        </span>

        <div className={'flex gap-1.5 overflow-x-auto pb-1'}>
          {rounds.map((round, index) => (
            <button
              key={round.key}
              type={'button'}
              onClick={() => setManualStageIndex(index)}
              className={cn(
                'shrink-0 rounded-full border px-3 py-1 font-semibold text-xs transition-colors',
                index === stageIndex
                  ? 'border-accent bg-accent text-accent-foreground'
                  : 'border-border-strong text-muted-foreground hover:bg-background',
              )}
            >
              {round.name}
            </button>
          ))}
        </div>

        <div className={'flex items-center justify-between'}>
          <button
            type={'button'}
            aria-label={'Fase anterior'}
            disabled={stageIndex === 0}
            onClick={() => setManualStageIndex(Math.max(0, stageIndex - 1))}
            className={
              'flex size-8 shrink-0 items-center justify-center rounded-full border disabled:opacity-30'
            }
          >
            <ChevronLeftIcon className={'size-4'} />
          </button>

          <span
            className={
              'font-display font-bold text-sm uppercase text-muted-foreground'
            }
          >
            {activeRound?.name}
          </span>

          <button
            type={'button'}
            aria-label={'Próxima fase'}
            disabled={stageIndex === rounds.length - 1}
            onClick={() =>
              setManualStageIndex(Math.min(rounds.length - 1, stageIndex + 1))
            }
            className={
              'flex size-8 shrink-0 items-center justify-center rounded-full border disabled:opacity-30'
            }
          >
            <ChevronRightIcon className={'size-4'} />
          </button>
        </div>

        {pendingInActiveRound.length > 0 && (
          <Button
            type={'button'}
            variant={'outline'}
            size={'sm'}
            className={'self-end'}
            onClick={() => handleSimulatePending(pendingInActiveRound)}
          >
            <DicesIcon />
            {'Simular pendentes ('}
            {pendingInActiveRound.length}
            {')'}
          </Button>
        )}

        <div className={'flex flex-col gap-3'}>
          {activeRound?.slots.map((slot) => (
            <BracketSlotCard
              key={slot.key}
              slot={slot}
              isFinal={activeRound.isFinal}
              onRegisterGoals={onRegisterGoals}
            />
          ))}
        </div>

        {simulateDialog}
      </div>
    );

  return (
    <div className={'flex flex-col gap-3'}>
      <span className={'font-medium text-muted-foreground text-xs uppercase'}>
        Chaveamento
      </span>

      <div className={'overflow-x-auto pb-2'}>
        <div ref={containerRef} className={'relative flex min-w-fit gap-14'}>
          <svg
            aria-hidden={true}
            className={
              'pointer-events-none absolute inset-0 overflow-visible text-border-strong'
            }
            width={svgSize.width}
            height={svgSize.height}
          >
            {paths.map((d) => (
              <path
                key={d}
                d={d}
                stroke={'currentColor'}
                strokeWidth={1.5}
                fill={'none'}
              />
            ))}
          </svg>

          {rounds.map((round, roundIndex) => {
            const pendingInRound = pendingMatchIds(round);

            return (
              <div key={round.key} className={'flex w-60 flex-col gap-2.5'}>
                <div className={'flex h-16 flex-col items-center gap-1.5'}>
                  <span
                    className={
                      'text-center font-display font-bold text-muted-foreground text-xs uppercase'
                    }
                  >
                    {round.name}
                  </span>

                  {pendingInRound.length > 0 && (
                    <Button
                      type={'button'}
                      variant={'outline'}
                      size={'sm'}
                      onClick={() => handleSimulatePending(pendingInRound)}
                    >
                      <DicesIcon />
                      {'Simular pendentes ('}
                      {pendingInRound.length}
                      {')'}
                    </Button>
                  )}
                </div>

                {/* Cada vaga cresce pelo seu peso (ver useTournamentBracket),
                    então o card fica centralizado entre os dois que o
                    alimentam na rodada anterior. Bye vira espaço vazio. */}
                <div className={'flex flex-1 flex-col'}>
                  {round.slots.map((slot, slotIndex) => (
                    <div
                      key={slot.key}
                      className={cn(
                        'flex basis-0 flex-col justify-center',
                        slot.kind !== 'bye' && 'py-2.5',
                      )}
                      style={{ flexGrow: round.weights[slotIndex] }}
                    >
                      <BracketSlotCard
                        slot={slot}
                        isFinal={round.isFinal}
                        cardRef={registerCardRef(roundIndex, slot.key)}
                        onRegisterGoals={onRegisterGoals}
                      />
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {simulateDialog}
    </div>
  );
};
