import { DicesIcon, SparklesIcon, Undo2Icon } from 'lucide-react';
import { Button } from '@/components';
import { cn, pluralize } from '@/lib';
import type { useCreateTournamentForm } from '@/shared/features/tournaments';
import { getDrawLabel, getOpenSlotsHint } from '../../../utils';
import { RosterOriginBar } from './roster-origin-bar';
import { RosterQuotaMeters } from './roster-quota-meters';

type RosterSummaryProps = {
  wizard: ReturnType<typeof useCreateTournamentForm>;
};

// Contagem do elenco, ações de completar (sortear / melhores / limpar) e
// cotas ou origem dos times, na ficha da etapa de elenco.
export const RosterSummary = ({ wizard }: RosterSummaryProps) => {
  const {
    selectedTeams,
    maxTeamsNumber,
    isChampions,
    useQuotas,
    confederationQuotas,
    autoTeamOrigins,
    slotsToFill,
    hasAutoTeams,
    clearAutoTeams,
    drawTeams,
    canDrawTeams,
    isDrawing,
    isRedraw,
    fillBestTeams,
    canFillBest,
    isFillingBest,
  } = wizard;
  const maxTeams = maxTeamsNumber ?? 0;
  const count = selectedTeams.size;
  const openSlots = Math.max(0, maxTeams - count);
  const isComplete = maxTeams > 0 && count === maxTeams;
  const isBusy = isDrawing || isFillingBest;
  const showBest = !useQuotas && slotsToFill > 0;

  return (
    <>
      <div className={'flex items-end gap-3.5 border-t pt-4'}>
        <span
          className={cn(
            'font-black font-display text-[64px] tabular-nums uppercase leading-[0.95]',
            isComplete && 'text-success',
          )}
        >
          {count}
          <span className={'text-border-strong'}>{`/${maxTeams}`}</span>
        </span>
        <span
          className={'pb-1 text-[13px] text-muted-foreground leading-[1.4]'}
        >
          <strong className={'text-foreground'}>
            {openSlots > 0
              ? `${openSlots} ${pluralize(openSlots, 'vaga aberta.', 'vagas abertas.')}`
              : 'Elenco completo.'}
          </strong>
          {openSlots > 0 && getOpenSlotsHint(isChampions, useQuotas)}
          {openSlots === 0 &&
            (hasAutoTeams
              ? ' Os automáticos podem ser trocados na lista.'
              : ' Confira os donos antes de criar.')}
        </span>
      </div>

      {(canDrawTeams || showBest || hasAutoTeams) && (
        <div className={'flex flex-col gap-2'}>
          {canDrawTeams && (
            <Button
              type={'button'}
              variant={openSlots > 0 ? 'default' : 'outline'}
              size={'lg'}
              disabled={isBusy}
              onClick={drawTeams}
              className={'h-11 w-full'}
            >
              <DicesIcon />
              {getDrawLabel({ isDrawing, isRedraw, slotsToFill })}
            </Button>
          )}
          {showBest && (
            <Button
              type={'button'}
              variant={'outline'}
              disabled={isBusy || !canFillBest}
              onClick={fillBestTeams}
              className={'w-full'}
            >
              <SparklesIcon />
              {isFillingBest ? 'Completando...' : `${slotsToFill} melhores`}
            </Button>
          )}
          {hasAutoTeams && (
            <Button
              type={'button'}
              variant={'ghost'}
              disabled={isBusy}
              onClick={clearAutoTeams}
              className={'w-full text-muted-foreground'}
            >
              <Undo2Icon />
              {'Limpar automáticos'}
            </Button>
          )}
        </div>
      )}

      {useQuotas && (
        <RosterQuotaMeters
          quotas={confederationQuotas}
          selectedTeams={selectedTeams}
        />
      )}
      {!useQuotas && hasAutoTeams && (
        <RosterOriginBar
          selectedTeams={selectedTeams}
          origins={autoTeamOrigins}
        />
      )}
    </>
  );
};
