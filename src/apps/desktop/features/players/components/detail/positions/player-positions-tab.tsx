import type { PlayerRating } from '@/features/admin/players';
import { EMPTY_CLASS } from '../../../utils';
import { PositionsPitch } from './positions-pitch';
import { PositionsRanking } from './positions-ranking';

type PlayerPositionsTabProps = {
  rating: PlayerRating | null;
};

export const PlayerPositionsTab = ({ rating }: PlayerPositionsTabProps) => {
  if (!rating || rating.positionRatings.length === 0)
    return (
      <p className={EMPTY_CLASS}>
        {'Sem rendimento por posição para este jogador.'}
      </p>
    );

  return (
    <div className={'flex flex-wrap items-start gap-6'}>
      <PositionsPitch positionRatings={rating.positionRatings} />
      <PositionsRanking positionRatings={rating.positionRatings} />
    </div>
  );
};
