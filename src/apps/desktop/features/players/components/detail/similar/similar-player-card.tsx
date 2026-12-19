import { Link } from 'react-router';
import { TeamCrest } from '@/components';
import type { SimilarPlayer } from '@/features/season/players';
import { KICKER_CLASS } from '../../../utils';
import { PlayerAvatar } from '../../player-avatar';

type SimilarPlayerCardProps = {
  player: SimilarPlayer;
};

export const SimilarPlayerCard = ({ player }: SimilarPlayerCardProps) => {
  const similarity = Math.round(player.similarity);

  return (
    <Link
      to={`/players/${player.id}`}
      className={
        'flex flex-col gap-4 rounded-2xl border p-4.5 transition-colors hover:border-border-strong hover:bg-muted/40'
      }
    >
      <span className={'flex items-center gap-3.5'}>
        <PlayerAvatar
          name={player.name}
          photoUrl={player.photoUrl}
          overall={player.latestRating?.overallRating}
          size={'md'}
        />
        <span className={'flex min-w-0 flex-1 flex-col gap-1'}>
          <span
            className={
              'truncate font-display font-extrabold text-[22px] uppercase leading-none'
            }
          >
            {player.name}
          </span>
          <span
            className={
              'flex min-w-0 items-center gap-1.5 text-[13px] text-muted-foreground'
            }
          >
            <TeamCrest size={'xs'} crestUrl={player.team.crestUrl} />
            <span className={'truncate'}>{player.team.name}</span>
            <span aria-hidden={true}>{'·'}</span>
            <span className={'shrink-0 font-mono text-xs'}>
              {player.positions.map(({ position }) => position).join(' · ')}
            </span>
          </span>
        </span>
      </span>

      <span className={'flex flex-col gap-2 border-t pt-3.5'}>
        <span className={'flex items-baseline justify-between'}>
          <span className={KICKER_CLASS}>{'Similaridade'}</span>
          <span className={'font-mono font-semibold text-[13px]'}>
            {similarity}%
          </span>
        </span>
        <span className={'block h-1.5 overflow-hidden rounded-full bg-muted'}>
          <span
            className={'block h-full rounded-full bg-foreground'}
            style={{ width: `${similarity}%` }}
          />
        </span>
      </span>
    </Link>
  );
};
