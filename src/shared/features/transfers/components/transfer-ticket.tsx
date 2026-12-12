import {
  ArrowLeftIcon,
  ArrowLeftRightIcon,
  ArrowRightIcon,
} from 'lucide-react';
import { OverallRatingBadge } from '@/components';
import { formatNumber, formatTime } from '@/lib';
import type { Transfer, TransferPlayer } from '../types';
import { PlayerCell } from './player-cell';
import { TeamCell } from './team-cell';
import { TransferOriginBadge } from './transfer-origin-badge';

// Cada lado lista os jogadores que o time ENTREGOU. Numa compra/venda pura
// um dos lados vem vazio, e a seta aponta só pra direção do movimento.
const getDirectionIcon = (transfer: Transfer) => {
  if (transfer.incomingPlayers.length === 0) return ArrowRightIcon;
  if (transfer.outgoingPlayers.length === 0) return ArrowLeftIcon;
  return ArrowLeftRightIcon;
};

export const TransferTicket = ({ transfer }: { transfer: Transfer }) => {
  const DirectionIcon = getDirectionIcon(transfer);

  return (
    <div
      className={
        'flex flex-col rounded-xl border bg-card shadow-xs sm:flex-row'
      }
    >
      <div className={'flex min-w-0 flex-1 flex-col gap-2.5 p-3.5'}>
        <TransferOriginBadge originType={transfer.originType} />

        <div
          className={
            'grid min-w-0 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-start gap-3'
          }
        >
          <TransferSide
            team={transfer.fromTeam}
            players={transfer.outgoingPlayers}
          />
          <DirectionIcon
            className={'mt-0.5 size-3.5 shrink-0 text-border-strong'}
          />
          <TransferSide
            team={transfer.toTeam}
            players={transfer.incomingPlayers}
          />
        </div>
      </div>

      <div
        className={
          'relative shrink-0 border-t border-dashed border-border-strong sm:border-t-0 sm:border-l'
        }
      >
        <span
          className={
            'absolute top-0 left-0 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-card sm:left-1/2'
          }
        />
        <span
          className={
            'absolute top-0 right-0 size-3.5 translate-x-1/2 -translate-y-1/2 rounded-full bg-card sm:top-auto sm:right-auto sm:bottom-0 sm:left-1/2 sm:-translate-x-1/2 sm:translate-y-1/2'
          }
        />
      </div>

      <div
        className={
          'flex shrink-0 flex-row items-center justify-between gap-4 p-3.5 sm:w-33 sm:flex-col sm:items-end sm:justify-center sm:gap-1.5 sm:text-right'
        }
      >
        <div className={'flex flex-col gap-0.5 sm:items-end'}>
          <span
            className={
              'font-display font-extrabold text-2xl text-value leading-none tabular-nums'
            }
          >
            {formatNumber(transfer.cost)}
          </span>
          <span
            className={
              'font-mono text-[9.5px] text-muted-foreground uppercase tracking-wide'
            }
          >
            {'coins'}
          </span>
        </div>

        <div className={'flex flex-col gap-0.5 sm:items-end'}>
          <span className={'font-mono text-xs tabular-nums'}>
            {formatTime(transfer.date)}
          </span>
          <span className={'max-w-27.5 truncate text-muted-foreground text-xs'}>
            {`por ${transfer.requestedBy.name}`}
          </span>
        </div>
      </div>
    </div>
  );
};

const TransferSide = ({
  team,
  players,
}: {
  team: Transfer['fromTeam'];
  players: TransferPlayer[];
}) => (
  <div className={'flex min-w-0 flex-col gap-2'}>
    <TeamCell team={team} />
    {players.length === 0 ? (
      <span className={'text-muted-foreground text-xs'}>
        {'Nenhum jogador'}
      </span>
    ) : (
      players.map((player) => (
        <div key={player.id} className={'flex min-w-0 items-center gap-2'}>
          <PlayerCell player={player} />
          <OverallRatingBadge rating={player.overall} />
        </div>
      ))
    )}
  </div>
);
