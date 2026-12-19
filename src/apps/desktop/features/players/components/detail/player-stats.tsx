import type { PlayerRating } from '@/features/admin/players';
import {
  cn,
  formatShortDate,
  getOverallRatingTextClassName,
  pluralize,
} from '@/lib';
import {
  getBestPositionRating,
  sortRolesByLevel,
  TILE_VALUE_CLASS,
} from '../../utils';
import { PlayerStatEmptyValue } from './player-stat-empty-value';
import { PlayerStatTile } from './player-stat-tile';
import { RoleStars } from './role-stars';

type PlayerStatsProps = {
  rating: PlayerRating | null;
};

// Faixa de números fixa acima das abas: melhor posição, função principal,
// habilidades/pé fraco e data da avaliação.
export const PlayerStats = ({ rating }: PlayerStatsProps) => {
  const best = rating ? getBestPositionRating(rating.positionRatings) : null;
  const roles = rating ? sortRolesByLevel(rating.roles) : [];
  const mainRole = roles[0];
  const otherRoles = roles.length - 1;

  return (
    <section
      aria-label={'Números do jogador'}
      className={'grid grid-cols-4 overflow-hidden rounded-2xl border'}
    >
      <PlayerStatTile
        label={'Melhor posição'}
        sub={
          best
            ? best.bonus > 0
              ? `Base ${best.base} + ${best.bonus} de bônus`
              : 'Sem bônus de posição'
            : 'Sem avaliação'
        }
      >
        {best ? (
          <span className={cn(TILE_VALUE_CLASS, 'tabular-nums')}>
            <span className={getOverallRatingTextClassName(best.overall)}>
              {best.overall}
            </span>
            {' · '}
            {best.position}
          </span>
        ) : (
          <PlayerStatEmptyValue />
        )}
      </PlayerStatTile>

      <PlayerStatTile
        label={'Função principal'}
        sub={
          mainRole ? (
            <>
              <RoleStars level={mainRole.level} />
              {` na ${mainRole.position}`}
              {otherRoles > 0 &&
                ` · +${otherRoles} ${pluralize(otherRoles, 'função', 'funções')}`}
            </>
          ) : (
            'Nenhuma função registrada'
          )
        }
      >
        {mainRole ? (
          <span className={TILE_VALUE_CLASS}>{mainRole.name}</span>
        ) : (
          <PlayerStatEmptyValue />
        )}
      </PlayerStatTile>

      <PlayerStatTile
        label={'Habilidades · Pé fraco'}
        sub={'Em estrelas, de 1 a 5'}
      >
        {rating ? (
          <span className={cn(TILE_VALUE_CLASS, 'tabular-nums')}>
            {rating.skillMoves}
            <span className={'text-value'}>{'★'}</span>
            <span className={'text-border-strong'}>{' / '}</span>
            {rating.weakFootAbility}
            <span className={'text-value'}>{'★'}</span>
          </span>
        ) : (
          <PlayerStatEmptyValue />
        )}
      </PlayerStatTile>

      <PlayerStatTile
        label={'Última avaliação'}
        sub={rating ? 'Rating mais recente capturado' : 'Sem avaliação'}
      >
        {rating ? (
          <span className={cn(TILE_VALUE_CLASS, 'tabular-nums')}>
            {formatShortDate(rating.capturedAt)}
          </span>
        ) : (
          <PlayerStatEmptyValue />
        )}
      </PlayerStatTile>
    </section>
  );
};
