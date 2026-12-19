import { Link } from 'react-router';
import { TeamCrest } from '@/components';
import type { PlayerListItem } from '@/features/admin/players';
import { FavoriteButton } from '@/features/season/favorites';
import {
  calculateAge,
  cn,
  getPositionGroupTextClassName,
  PREFERRED_FOOT_LABELS,
} from '@/lib';
import { NegotiateButton } from '@/shared/features/players';
import { PlayerAvatar } from './player-avatar';
import { MY_SQUAD_PILL_CLASS } from './team-badge';

type PlayerCardProps = {
  player: PlayerListItem;
  isMine: boolean;
};

// Versão desktop do PlayerCard do mobile: mesmo topo (foto + overall, nome,
// posições) e rodapé com time, nacionalidade, G/A e negociação.
export const PlayerCard = ({ player, isMine }: PlayerCardProps) => {
  const positions = player.positions.map(({ position }) => position);
  const primaryPosition = positions[0];

  return (
    <article
      className={
        'relative flex flex-col overflow-hidden rounded-2xl border bg-card transition-colors hover:border-border-strong hover:bg-surface-raised/40'
      }
    >
      <div className={'flex items-center gap-3.5 py-4 pr-2 pl-4'}>
        <PlayerAvatar
          name={player.name}
          photoUrl={player.photoUrl}
          overall={player.latestRating?.overallRating}
          size={'md'}
        />

        <Link
          to={`/players/${player.id}`}
          className={
            'flex min-w-0 flex-1 flex-col gap-0.5 after:absolute after:inset-0'
          }
        >
          <span className={'truncate font-semibold text-base leading-tight'}>
            {player.name}
          </span>
          <span className={'truncate font-mono text-muted-foreground text-xs'}>
            {primaryPosition && (
              <span
                className={cn(
                  'font-semibold',
                  getPositionGroupTextClassName(primaryPosition),
                )}
              >
                {positions.join(' ')}
              </span>
            )}
            {primaryPosition && ' · '}
            {calculateAge(player.birthdate)} anos ·{' '}
            {PREFERRED_FOOT_LABELS[player.preferredFoot]}
          </span>
        </Link>

        <div className={'relative z-10 shrink-0'}>
          <FavoriteButton playerId={player.id} isFavorite={player.isFavorite} />
        </div>
      </div>

      <div
        className={cn(
          'mt-auto flex items-center gap-2.5 border-t px-3.5 py-2.5',
          isMine ? 'bg-accent/5' : 'bg-background/50',
        )}
      >
        {isMine && <span className={MY_SQUAD_PILL_CLASS}>{'Seu elenco'}</span>}
        <TeamCrest size={'sm'} crestUrl={player.team.crestUrl} />
        <span className={'min-w-0 flex-1 truncate text-[13px]'}>
          <span className={'font-semibold'}>{player.team.name}</span>
          <span className={'text-muted-foreground'}>
            {' · '}
            {player.nationality.name}
          </span>
        </span>
        {player.stats && (
          <span
            className={
              'shrink-0 font-mono text-muted-foreground text-xs tabular-nums'
            }
          >
            {`${player.stats.goalsScored}G · ${player.stats.goalsAssisted}A`}
          </span>
        )}
        {!isMine && (
          <div className={'relative z-10 shrink-0'}>
            <NegotiateButton
              playerId={player.id}
              team={player.team}
              className={'h-7 rounded-full px-2.5 text-xs'}
            />
          </div>
        )}
      </div>
    </article>
  );
};
