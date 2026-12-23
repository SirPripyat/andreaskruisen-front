import { XIcon } from 'lucide-react';
import { OverallChip } from '@/apps/desktop/features/players/components';
import { Button } from '@/components/ui';
import type { RosterPlayer } from '@/features/season/squads';
import { TradePlayerIdentity } from './trade-player-identity';

type SelectedPlayerSlotProps = {
  player: RosterPlayer | undefined;
  onRemove: () => void;
};

// Vaga da troca: o jogador escolhido (com tirar) ou o tracejado de vaga
// livre. Cada lado tem sempre MAX_PLAYERS_PER_SIDE vagas.
export const SelectedPlayerSlot = ({
  player,
  onRemove,
}: SelectedPlayerSlotProps) => {
  if (!player)
    return (
      <div
        className={
          'flex h-16 items-center justify-center rounded-[10px] border border-border-strong border-dashed text-muted-foreground text-xs'
        }
      >
        {'Vaga livre · escolha no elenco'}
      </div>
    );

  return (
    <div
      className={
        'flex h-16 items-center gap-2.5 rounded-[10px] border border-border-strong bg-surface pr-1.5 pl-2.5'
      }
    >
      <TradePlayerIdentity player={player} />
      <OverallChip rating={player.overallRating} />
      <Button
        type={'button'}
        variant={'ghost'}
        size={'icon-sm'}
        aria-label={`Tirar ${player.name} da troca`}
        onClick={onRemove}
        className={'text-muted-foreground'}
      >
        <XIcon className={'size-3.5'} />
      </Button>
    </div>
  );
};
