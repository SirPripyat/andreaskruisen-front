import { ArrowLeftRightIcon, CoinsIcon } from 'lucide-react';
import { Badge, Skeleton } from '@/components/ui';
import type { Transfer, TransferPlayer } from '@/features/season/transfers';
import { formatDate, formatNumber } from '@/lib';
import { TransferOriginBadge } from '@/shared/features/transfers';

export type TeamTransferView = {
  transfer: Transfer;
  partnerTeam: Transfer['fromTeam'];
  sent: TransferPlayer[];
  received: TransferPlayer[];
};

// outgoingPlayers saíram de fromTeam e incomingPlayers saíram de toTeam; o que
// o time atual entregou/recebeu depende de qual dos dois lados ele é.
export const toTeamPerspective = (
  transfer: Transfer,
  teamId: string,
): TeamTransferView | null => {
  if (transfer.fromTeam.id === teamId)
    return {
      transfer,
      partnerTeam: transfer.toTeam,
      sent: transfer.outgoingPlayers,
      received: transfer.incomingPlayers,
    };
  if (transfer.toTeam.id === teamId)
    return {
      transfer,
      partnerTeam: transfer.fromTeam,
      sent: transfer.incomingPlayers,
      received: transfer.outgoingPlayers,
    };
  return null;
};

export const joinTransferPlayerNames = (players: TransferPlayer[]) =>
  players.map((player) => player.name).join(', ');

const describeMovement = ({ sent, received }: TeamTransferView) =>
  [
    sent.length > 0 ? `Saiu ${joinTransferPlayerNames(sent)}` : null,
    received.length > 0 ? `Chegou ${joinTransferPlayerNames(received)}` : null,
  ]
    .filter(Boolean)
    .join(' · ');

export const TeamTransfersList = ({
  teamId,
  transfers,
  isPending,
}: {
  teamId: string;
  transfers: Transfer[];
  isPending: boolean;
}) => {
  if (isPending) {
    return (
      <div className="flex flex-col gap-2">
        <Skeleton className="h-14 w-full" />
        <Skeleton className="h-14 w-full" />
      </div>
    );
  }

  const views = transfers
    .map((transfer) => toTeamPerspective(transfer, teamId))
    .filter((view): view is TeamTransferView => view !== null);

  if (views.length === 0) {
    return (
      <p className="p-4 text-center text-muted-foreground text-sm">
        Nenhuma troca envolvendo este time nesta temporada.
      </p>
    );
  }

  return (
    <div className="flex flex-col">
      {views.map((view) => (
        <div
          key={view.transfer.transferId}
          className={'flex items-center gap-3 border-b py-3.5 last:border-0'}
        >
          <span
            className={
              'flex size-9 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground'
            }
          >
            <ArrowLeftRightIcon className={'size-4'} />
          </span>
          <div className={'flex min-w-0 flex-col'}>
            <span className={'font-medium text-sm'}>
              {describeMovement(view)}
            </span>
            <span className={'truncate text-muted-foreground text-xs'}>
              {`com ${view.partnerTeam.name} · solicitado por ${view.transfer.requestedBy.name}`}
            </span>
          </div>
          <TransferOriginBadge
            originType={view.transfer.originType}
            className={'shrink-0'}
          />
          <Badge variant={'secondary'} className={'ml-auto shrink-0 gap-1.5'}>
            <CoinsIcon className={'size-3.5'} />
            {`${formatNumber(view.transfer.cost)} coins`}
          </Badge>
          <span className={'shrink-0 font-mono text-muted-foreground text-xs'}>
            {formatDate(view.transfer.date)}
          </span>
        </div>
      ))}
    </div>
  );
};
