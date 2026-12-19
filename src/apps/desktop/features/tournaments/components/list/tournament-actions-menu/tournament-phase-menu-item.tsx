import { ChevronsRightIcon, FlagIcon, LockIcon } from 'lucide-react';
import { toast } from 'sonner';
import { DropdownMenuItem } from '@/components/ui';
import type { TournamentListItem } from '@/features/season/tournaments';
import {
  isDecisivePhase,
  useAdvancePhase,
} from '@/features/season/tournaments';
import { cn } from '@/lib';

type TournamentPhaseMenuItemProps = {
  tournament: TournamentListItem;
  onFinish: () => void;
};

const getRemainingLabel = (remaining: number) =>
  remaining === 1
    ? 'Falta 1 partida para liberar'
    : `Faltam ${remaining} partidas para liberar`;

// Avançar fase / finalizar torneio: só com o torneio em andamento, travado
// (com o progresso da fase) até todas as partidas serem disputadas.
export const TournamentPhaseMenuItem = ({
  tournament,
  onFinish,
}: TournamentPhaseMenuItemProps) => {
  const { mutate: advancePhase } = useAdvancePhase(tournament.id);
  const { format, currentPhase, finishedAt, progress } = tournament;

  if (finishedAt || !currentPhase) return null;

  const decisive = isDecisivePhase(format, currentPhase.name);
  const played = progress?.playedMatches ?? 0;
  const total = progress?.totalMatches ?? 0;
  const ready = total > 0 && played === total;
  const percent = total > 0 ? (played / total) * 100 : 0;

  const handleAdvance = () =>
    advancePhase(currentPhase.id, {
      onSuccess: () =>
        toast.success('Fase avançada — a próxima rodada já foi gerada.'),
    });

  const ReadyIcon = decisive ? FlagIcon : ChevronsRightIcon;

  return (
    <DropdownMenuItem
      disabled={!ready}
      onClick={decisive ? onFinish : handleAdvance}
      className={cn(
        'gap-3 rounded-[10px] p-2.5',
        ready
          ? 'bg-accent-surface focus:bg-accent/25'
          : 'border border-border-strong border-dashed data-disabled:opacity-100',
      )}
    >
      <span
        className={cn(
          'grid size-8.5 shrink-0 place-items-center rounded-[9px]',
          ready
            ? 'bg-accent text-accent-foreground'
            : 'bg-border text-muted-foreground',
        )}
      >
        {ready ? <ReadyIcon /> : <LockIcon />}
      </span>

      <span className={'flex min-w-0 flex-1 flex-col gap-1.5'}>
        <span
          className={cn(
            'font-semibold text-sm',
            !ready && 'font-medium text-muted-foreground',
          )}
        >
          {decisive ? 'Finalizar torneio' : 'Avançar fase'}
        </span>

        <span className={'flex items-center gap-2'}>
          <span
            className={
              'h-1 flex-1 overflow-hidden rounded-full bg-border-strong'
            }
          >
            <span
              className={cn(
                'block h-full rounded-full',
                ready ? 'bg-success' : 'bg-warning',
              )}
              style={{ width: `${percent}%` }}
            />
          </span>
          <span className={'font-mono text-[11px] text-muted-foreground'}>
            {`${played}/${total}`}
          </span>
        </span>

        {!ready && (
          <span className={'text-[11px] text-muted-foreground'}>
            {getRemainingLabel(total - played)}
          </span>
        )}
      </span>
    </DropdownMenuItem>
  );
};
