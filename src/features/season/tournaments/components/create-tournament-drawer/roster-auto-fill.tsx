import { DicesIcon, SparklesIcon, Undo2Icon } from 'lucide-react';
import { Button } from '@/components/ui';
import { cn } from '@/lib';
import type { RosterAutoOrigin } from '../../types';
import type { SelectedTeamEntry } from '../select-tournament-teams';

// Ações que completam o elenco automaticamente (ver useCreateTournamentDrawer):
// as duas agem só nas vagas não escolhidas à mão e substituem os
// automáticos anteriores.
export type RosterAutoFill = {
  origins: ReadonlyMap<string, RosterAutoOrigin>;
  slotsToFill: number;
  hasAutoTeams: boolean;
  onClear: () => void;
  canDraw: boolean;
  isDrawing: boolean;
  isRedraw: boolean;
  onDraw: () => void;
  // "N melhores" só existe sem cotas — GET /clubs não traz a confederação.
  showBest: boolean;
  canFillBest: boolean;
  isFillingBest: boolean;
  onFillBest: () => void;
};

const plural = (count: number, singular: string, pluralForm: string) =>
  count === 1 ? singular : pluralForm;

const getDrawLabel = ({ isDrawing, isRedraw, slotsToFill }: RosterAutoFill) => {
  if (isDrawing) return 'Sorteando...';
  if (isRedraw) return 'Sortear de novo';
  return `Sortear ${slotsToFill} ${plural(slotsToFill, 'faltante', 'faltantes')}`;
};

type RosterAutoFillActionsProps = {
  autoFill: RosterAutoFill;
  // Com vaga aberta o sorteio é a ação principal (botão cheio).
  hasOpenSlots: boolean;
};

export const RosterAutoFillActions = ({
  autoFill,
  hasOpenSlots,
}: RosterAutoFillActionsProps) => {
  const {
    hasAutoTeams,
    onClear,
    canDraw,
    isDrawing,
    onDraw,
    showBest,
    canFillBest,
    isFillingBest,
    onFillBest,
    slotsToFill,
  } = autoFill;
  const isBusy = isDrawing || isFillingBest;

  if (!canDraw && !showBest && !hasAutoTeams) return null;

  return (
    <div
      className={
        'flex w-full flex-wrap gap-2 *:h-11 *:flex-1 @xl:w-auto @xl:*:h-9 @xl:*:flex-none'
      }
    >
      {hasAutoTeams && (
        <Button
          type={'button'}
          variant={'ghost'}
          disabled={isBusy}
          onClick={onClear}
        >
          <Undo2Icon />
          {'Limpar automáticos'}
        </Button>
      )}
      {showBest && (
        <Button
          type={'button'}
          variant={'outline'}
          disabled={isBusy || !canFillBest}
          onClick={onFillBest}
        >
          <SparklesIcon />
          {isFillingBest ? 'Completando...' : `${slotsToFill} melhores`}
        </Button>
      )}
      {canDraw && (
        <Button
          type={'button'}
          variant={hasOpenSlots ? 'default' : 'outline'}
          disabled={isBusy}
          onClick={onDraw}
        >
          <DicesIcon />
          {getDrawLabel(autoFill)}
        </Button>
      )}
    </div>
  );
};

// Sorteado não leva tag — só "Melhor" é marcado.
const ORIGIN_BADGE: Partial<
  Record<RosterAutoOrigin, { label: string; className: string }>
> = {
  best: { label: 'Melhor', className: 'bg-value/15 text-foreground' },
};

type RosterOriginBadgeProps = {
  origin: RosterAutoOrigin | undefined;
  className?: string;
};

// Tag de origem de um time do elenco — escolhido à mão ou sorteado não
// mostra nada.
export const RosterOriginBadge = ({
  origin,
  className,
}: RosterOriginBadgeProps) => {
  const badge = origin && ORIGIN_BADGE[origin];
  if (!badge) return null;

  return (
    <span
      className={cn(
        'shrink-0 rounded px-1.5 py-0.5 font-semibold text-[10px] uppercase tracking-wide',
        badge.className,
        className,
      )}
    >
      {badge.label}
    </span>
  );
};

// Pior automático (menor overall) — é quem cede a vaga quando o usuário
// escolhe um time à mão com o elenco cheio.
export const getSwapCandidate = (
  entries: SelectedTeamEntry[],
  origins: ReadonlyMap<string, RosterAutoOrigin>,
): SelectedTeamEntry | undefined =>
  entries
    .filter((entry) => origins.has(entry.team.id))
    .sort(
      (a, b) =>
        (a.team.averageOverallRating ?? 0) - (b.team.averageOverallRating ?? 0),
    )[0];
