import { ArrowRightIcon } from 'lucide-react';
import { Link } from 'react-router';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Card,
  Skeleton,
} from '@/components/ui';
import { cn, getInitials } from '@/lib';
import type { TransferPlayer } from '@/shared/features/transfers';
import type { DashboardMarket } from '../types';

type DashboardMarketCardProps = {
  transfers?: DashboardMarket;
  isPending: boolean;
};

type DashboardTransfer = DashboardMarket['latestTransfers'][number];

type TransferTeam = DashboardTransfer['fromTeam'];

type PlayerMovement = {
  key: string;
  player: TransferPlayer;
  from: TransferTeam;
  to: TransferTeam;
};

const CARD_CLASS = 'gap-2 rounded-2xl p-5 md:gap-3 md:p-6';

// Uma linha por jogador: outgoingPlayers vão de fromTeam para toTeam,
// incomingPlayers fazem o caminho inverso.
const toPlayerMovements = (transfers: DashboardTransfer[]): PlayerMovement[] =>
  transfers.flatMap((transfer) => [
    ...transfer.outgoingPlayers.map((player) => ({
      key: `${transfer.transferId}-${player.id}`,
      player,
      from: transfer.fromTeam,
      to: transfer.toTeam,
    })),
    ...transfer.incomingPlayers.map((player) => ({
      key: `${transfer.transferId}-${player.id}`,
      player,
      from: transfer.toTeam,
      to: transfer.fromTeam,
    })),
  ]);

export const DashboardMarketCard = ({
  transfers,
  isPending,
}: DashboardMarketCardProps) => {
  if (isPending || !transfers) {
    return (
      <Card className={CARD_CLASS}>
        <Skeleton className={'h-5 w-24'} />
        <Skeleton className={'h-12 w-full'} />
        <Skeleton className={'h-12 w-full'} />
      </Card>
    );
  }

  const movements = toPlayerMovements(transfers.latestTransfers);

  return (
    <Card className={CARD_CLASS}>
      <div className={'flex items-center justify-between gap-2'}>
        <h2 className={'font-semibold text-sm'}>{'Mercado'}</h2>
        <Link
          to={'/transfers'}
          className={'font-semibold text-accent text-[13px] hover:underline'}
        >
          {'Ver tudo'}
        </Link>
      </div>

      {movements.length === 0 ? (
        <p className={'text-muted-foreground text-sm'}>
          {'Nenhuma transferência ainda.'}
        </p>
      ) : (
        <ul className={'flex flex-col'}>
          {movements.map(({ key, player, from, to }, index) => (
            <li
              key={key}
              className={cn(
                'flex items-center gap-3 py-2.5',
                index > 0 && 'border-t',
              )}
            >
              <Avatar size={'lg'}>
                <AvatarImage src={player.photoUrl} alt={player.name} />
                <AvatarFallback className={'font-bold text-xs'}>
                  {getInitials(player.name)}
                </AvatarFallback>
              </Avatar>
              <div
                className={
                  'flex min-w-0 flex-1 flex-col md:flex-row md:items-center md:gap-3'
                }
              >
                <span className={'truncate font-semibold text-sm md:flex-1'}>
                  {player.name}
                </span>
                <span
                  className={
                    'flex min-w-0 items-center gap-1.5 text-muted-foreground text-xs'
                  }
                >
                  <span className={'truncate'}>{from.name}</span>
                  <ArrowRightIcon
                    className={'size-3.5 shrink-0 text-accent'}
                    aria-label={'para'}
                  />
                  <b className={'truncate text-foreground'}>{to.name}</b>
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
};
