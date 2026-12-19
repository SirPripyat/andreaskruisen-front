import { Skeleton } from '@/components/ui';
import type { SimilarPlayer } from '@/features/season/players';
import { EMPTY_CLASS } from '../../../utils';
import { SimilarPlayerCard } from './similar-player-card';

const GRID_CLASS = 'grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-4';
const SKELETON_COUNT = 8;

type PlayerSimilarTabProps = {
  players: SimilarPlayer[];
  isPending: boolean;
};

export const PlayerSimilarTab = ({
  players,
  isPending,
}: PlayerSimilarTabProps) => {
  if (isPending)
    return (
      <div className={GRID_CLASS}>
        {Array.from({ length: SKELETON_COUNT }, (_, index) => (
          <Skeleton
            // biome-ignore lint/suspicious/noArrayIndexKey: fixed-size placeholder list, order never changes
            key={index}
            className={'h-38 rounded-2xl'}
          />
        ))}
      </div>
    );

  if (players.length === 0)
    return (
      <p className={EMPTY_CLASS}>{'Nenhum jogador semelhante encontrado.'}</p>
    );

  return (
    <div className={GRID_CLASS}>
      {players.map((player) => (
        <SimilarPlayerCard key={player.id} player={player} />
      ))}
    </div>
  );
};
