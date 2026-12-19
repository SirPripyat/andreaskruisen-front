import { ArrowRightIcon, CoinsIcon } from 'lucide-react';
import { Link } from 'react-router';
import { OverallRatingBadge, TeamCrest } from '@/components';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui';
import {
  describeTransferTeams,
  getPayingTeam,
  type Transfer,
  toPlayerMoves,
} from '@/features/season/transfers';
import { cn, formatNumber, formatTime } from '@/lib';
import { TRANSFER_ORIGINS } from '@/shared/features/transfers';

export const MarketTransferCard = ({ transfer }: { transfer: Transfer }) => {
  const origin = TRANSFER_ORIGINS[transfer.originType];
  const moves = toPlayerMoves(transfer);

  return (
    <article className={'overflow-hidden rounded-2xl border bg-card'}>
      <div className={'flex items-center gap-3 p-3.5'}>
        <div
          className={cn(
            'grid size-11 shrink-0 place-items-center rounded-xl',
            origin.tileClassName,
          )}
        >
          <origin.icon aria-hidden={true} className={'size-5.5'} />
        </div>

        <div className={'flex min-w-0 flex-1 flex-col gap-0.5'}>
          <span className={'truncate font-semibold text-base leading-tight'}>
            {describeTransferTeams(transfer)}
          </span>
          <span className={'truncate font-mono text-muted-foreground text-xs'}>
            {`${origin.label} · ${formatTime(transfer.date)} · por ${transfer.requestedBy.name}`}
          </span>
        </div>
      </div>

      {moves.length > 0 && (
        <ul className={'flex flex-col gap-2 px-3.5 pb-3'}>
          {moves.map(({ player, from, to }) => (
            <li
              key={player.id}
              className={'flex min-h-10 items-center gap-2.5'}
            >
              <Link
                to={`/players/${player.id}`}
                className={'flex min-w-0 flex-1 items-center gap-2.5'}
              >
                <Avatar size={'lg'}>
                  <AvatarImage src={player.photoUrl} alt={''} />
                  <AvatarFallback className={'font-bold text-xs'}>
                    {player.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <span className={'truncate font-semibold text-sm'}>
                  {player.name}
                </span>
              </Link>

              <OverallRatingBadge rating={player.overall} />

              <span
                role={'img'}
                aria-label={`De ${from.name} para ${to.name}`}
                className={'flex shrink-0 items-center gap-1'}
              >
                <TeamCrest size={'sm'} crestUrl={from.crestUrl} />
                <ArrowRightIcon
                  aria-hidden={true}
                  className={'size-3 text-accent'}
                />
                <TeamCrest size={'sm'} crestUrl={to.crestUrl} />
              </span>
            </li>
          ))}
        </ul>
      )}

      {transfer.cost !== 0 && (
        <div
          className={
            'flex items-center justify-between gap-2 border-t bg-background/60 px-3.5 py-2.5'
          }
        >
          <span
            className={
              'inline-flex items-center gap-1.5 font-mono font-semibold text-sm text-value tabular-nums'
            }
          >
            <CoinsIcon aria-hidden={true} className={'size-3.5'} />
            {`${formatNumber(Math.abs(transfer.cost))} coins`}
          </span>
          <span className={'truncate text-muted-foreground text-xs'}>
            {`pagos por ${getPayingTeam(transfer).name}`}
          </span>
        </div>
      )}
    </article>
  );
};
