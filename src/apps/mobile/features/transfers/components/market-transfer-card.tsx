import type { LucideIcon } from 'lucide-react';
import {
  ArrowRightIcon,
  CoinsIcon,
  Cpu as CpuIcon,
  HandshakeIcon,
} from 'lucide-react';
import { Link } from 'react-router';
import { TeamCrest } from '@/apps/mobile/components';
import { OverallRatingBadge } from '@/components';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui';
import { cn, formatNumber, formatTime } from '@/lib';
import type {
  Transfer,
  TransferOriginType,
  TransferPlayer,
} from '@/shared/features/transfers';

type TransferTeam = Transfer['fromTeam'];

type PlayerMove = {
  player: TransferPlayer;
  from: TransferTeam;
  to: TransferTeam;
};

const ORIGIN_META: Record<
  TransferOriginType,
  { label: string; icon: LucideIcon; tileClassName: string }
> = {
  NEGOTIATION: {
    label: 'Negociação',
    icon: HandshakeIcon,
    tileClassName: 'bg-accent-surface text-accent',
  },
  MARKET: {
    label: 'Mercado',
    icon: CpuIcon,
    tileClassName: 'bg-info-surface text-info',
  },
};

// outgoingPlayers vão de fromTeam para toTeam; incomingPlayers fazem o
// caminho inverso. Uma linha por jogador.
const toPlayerMoves = (transfer: Transfer): PlayerMove[] => [
  ...transfer.outgoingPlayers.map((player) => ({
    player,
    from: transfer.fromTeam,
    to: transfer.toTeam,
  })),
  ...transfer.incomingPlayers.map((player) => ({
    player,
    from: transfer.toTeam,
    to: transfer.fromTeam,
  })),
];

// Numa compra/venda pura um dos lados vem vazio: a seta aponta só pra direção
// em que os jogadores andaram.
const describeTeams = ({
  fromTeam,
  toTeam,
  outgoingPlayers,
  incomingPlayers,
}: Transfer) => {
  if (incomingPlayers.length === 0) return `${fromTeam.name} → ${toTeam.name}`;
  if (outgoingPlayers.length === 0) return `${toTeam.name} → ${fromTeam.name}`;
  return `${fromTeam.name} ⇄ ${toTeam.name}`;
};

// fromTeam é o time de quem pediu a operação e é quem paga; custo negativo
// (saldo líquido de uma negociação) significa que o outro lado pagou.
const getPayingTeam = ({ cost, fromTeam, toTeam }: Transfer) =>
  cost >= 0 ? fromTeam : toTeam;

export const MarketTransferCard = ({ transfer }: { transfer: Transfer }) => {
  const origin = ORIGIN_META[transfer.originType];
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
            {describeTeams(transfer)}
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
                <TeamCrest crestUrl={from.crestUrl} className={'size-5'} />
                <ArrowRightIcon
                  aria-hidden={true}
                  className={'size-3 text-accent'}
                />
                <TeamCrest crestUrl={to.crestUrl} className={'size-5'} />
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
