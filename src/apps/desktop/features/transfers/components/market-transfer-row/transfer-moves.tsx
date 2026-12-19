import { type Transfer, toPlayerMoves } from '@/features/season/transfers';
import { PlayerMoveItem } from './player-move-item';

type TransferMovesProps = {
  transfer: Transfer;
};

export const TransferMoves = ({ transfer }: TransferMovesProps) => (
  <ul
    className={
      'flex min-w-0 flex-[1_1_320px] flex-col justify-center gap-2 border-l px-4 py-3'
    }
  >
    {toPlayerMoves(transfer).map((move) => (
      <PlayerMoveItem key={move.player.id} move={move} />
    ))}
  </ul>
);
