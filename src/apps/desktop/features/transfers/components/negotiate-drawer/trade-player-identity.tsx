import { PlayerAvatar } from '@/apps/desktop/features/players/components';
import type { RosterPlayer } from '@/features/season/squads';
import { cn, getPositionGroupTextClassName } from '@/lib';

// Primária primeiro, como na listagem de jogadores; sem posições
// cadastradas cai na posição do elenco.
const getPositions = (player: RosterPlayer) => {
  if (player.positions.length === 0) return [player.position];
  return [...player.positions]
    .sort((a, b) => Number(b.isPrimary) - Number(a.isPrimary))
    .map(({ position }) => position);
};

// Foto + nome + "ZAG LE · Titular", no mesmo padrão da tela de jogadores.
export const TradePlayerIdentity = ({ player }: { player: RosterPlayer }) => {
  const positions = getPositions(player);

  return (
    <span className={'flex min-w-0 flex-1 items-center gap-3'}>
      <PlayerAvatar name={player.name} photoUrl={player.photoUrl} />
      <span className={'flex min-w-0 flex-col gap-0.5 text-left'}>
        <span className={'truncate font-semibold text-sm'}>{player.name}</span>
        <span className={'truncate font-mono text-muted-foreground text-xs'}>
          <span
            className={cn(
              'font-semibold',
              getPositionGroupTextClassName(positions[0]),
            )}
          >
            {positions.join(' ')}
          </span>
          {` · ${player.isStarter ? 'Titular' : 'Reserva'}`}
        </span>
      </span>
    </span>
  );
};
