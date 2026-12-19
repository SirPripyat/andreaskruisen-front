import {
  ArrowLeftRightIcon,
  CheckIcon,
  ChevronRightIcon,
  ClockIcon,
  CoinsIcon,
  XIcon,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { toast } from 'sonner';
import { TeamCrest } from '@/components';
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarImage,
  Button,
} from '@/components/ui';
import {
  type NegotiationPlayerSummary,
  STATUS_LABELS,
  useAcceptNegotiation,
  useRejectNegotiation,
} from '@/features/season/negotiations';
import {
  type DirectedNegotiation,
  getNegotiationPerspective,
} from '@/features/season/transfers';
import { cn, formatDateTime, formatNumber } from '@/lib';
import { NegotiationClauseBadge } from '@/shared/features/transfers';

type TradeSideProps = {
  label: string;
  labelClassName: string;
  players: NegotiationPlayerSummary[];
  align: 'start' | 'end';
};

const TradeSide = ({
  label,
  labelClassName,
  players,
  align,
}: TradeSideProps) => (
  <div
    className={cn(
      'flex min-w-0 items-center gap-2',
      align === 'end' && 'flex-row-reverse',
    )}
  >
    {players.length > 0 && (
      <AvatarGroup className={'shrink-0'}>
        {players.map((player) => (
          <Avatar key={player.id}>
            <AvatarImage src={player.photoUrl} alt={player.name} />
            <AvatarFallback>{player.name.charAt(0)}</AvatarFallback>
          </Avatar>
        ))}
      </AvatarGroup>
    )}
    <div
      className={cn(
        'flex min-w-0 flex-1 flex-col gap-1',
        align === 'end' && 'items-end text-right',
      )}
    >
      <span
        className={cn(
          'font-mono font-semibold text-[10px] uppercase tracking-wider',
          labelClassName,
        )}
      >
        {label}
      </span>
      {players.length > 0 ? (
        players.map((player) => (
          <Link
            key={player.id}
            to={`/players/${player.id}`}
            className={
              'w-full truncate font-semibold text-[13px] leading-[18px]'
            }
          >
            {player.name}
          </Link>
        ))
      ) : (
        <span className={'text-muted-foreground text-xs italic'}>
          {'Somente dinheiro'}
        </span>
      )}
    </div>
  </div>
);

const FooterStrip = ({ children }: { children: ReactNode }) => (
  <div
    className={
      'flex items-center justify-between gap-2 border-t bg-background/60 px-3.5 py-2.5'
    }
  >
    {children}
  </div>
);

const AnswerActions = ({ negotiationId }: { negotiationId: string }) => {
  const { mutate: accept, isPending: isAccepting } = useAcceptNegotiation();
  const { mutate: reject, isPending: isRejecting } = useRejectNegotiation();

  const isBusy = isAccepting || isRejecting;

  return (
    <FooterStrip>
      <Button
        className={'h-10 flex-1'}
        disabled={isBusy}
        onClick={() =>
          accept(negotiationId, {
            onSuccess: () => toast.success('Negociação aceita.'),
          })
        }
      >
        <CheckIcon />
        {isAccepting ? 'Aceitando...' : 'Aceitar'}
      </Button>
      <Button
        variant={'outline'}
        className={'h-10 flex-1'}
        disabled={isBusy}
        onClick={() =>
          reject(negotiationId, {
            onSuccess: () => toast.success('Negociação rejeitada.'),
          })
        }
      >
        <XIcon />
        {isRejecting ? 'Rejeitando...' : 'Rejeitar'}
      </Button>
    </FooterStrip>
  );
};

const PILL_CLASS =
  'inline-flex h-6.5 items-center gap-1.5 rounded-full px-2.5 font-semibold text-xs';

export const MarketNegotiationCard = ({
  negotiation,
}: {
  negotiation: DirectedNegotiation;
}) => {
  const { isReceived, counterparty, playersIn, playersOut, signedCoins } =
    getNegotiationPerspective(negotiation);
  const isPending = negotiation.status === 'PENDING';

  return (
    <article className={'overflow-hidden rounded-2xl border bg-card'}>
      <Link
        to={`/teams/${counterparty.team.id}`}
        className={'flex items-center gap-3 p-3.5 active:bg-accent/5'}
      >
        <span
          className={
            'grid size-11 shrink-0 place-items-center rounded-xl bg-muted'
          }
        >
          <TeamCrest crestUrl={counterparty.team.crestUrl} />
        </span>
        <span className={'flex min-w-0 flex-1 flex-col gap-0.5'}>
          <span className={'truncate font-semibold text-base leading-tight'}>
            {counterparty.team.name}
          </span>
          <span className={'truncate font-mono text-muted-foreground text-xs'}>
            {`${isReceived ? 'de' : 'para'} ${counterparty.user.name} · ${formatDateTime(negotiation.createdAt)}`}
          </span>
        </span>
        <ChevronRightIcon
          aria-hidden={true}
          className={'size-4 shrink-0 text-muted-foreground'}
        />
      </Link>

      <div className={'flex flex-col gap-3 px-3.5 pb-3.5'}>
        <div
          className={
            'grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 rounded-xl bg-muted/55 p-3'
          }
        >
          <TradeSide
            label={'Você recebe'}
            labelClassName={'text-success'}
            players={playersIn}
            align={'start'}
          />
          <span
            className={
              'grid size-7 shrink-0 place-items-center rounded-full border bg-card text-accent'
            }
          >
            <ArrowLeftRightIcon aria-hidden={true} className={'size-3.5'} />
          </span>
          <TradeSide
            label={'Você envia'}
            labelClassName={'text-critical'}
            players={playersOut}
            align={'end'}
          />
        </div>

        {signedCoins !== 0 && (
          <div className={'flex items-center gap-1.5 text-[13px]'}>
            <CoinsIcon aria-hidden={true} className={'size-3.5 text-value'} />
            <span className={'text-muted-foreground'}>
              {signedCoins > 0 ? 'Você recebe' : 'Você paga'}
            </span>
            <span
              className={cn(
                'font-mono font-semibold tabular-nums',
                signedCoins > 0 ? 'text-success' : 'text-critical',
              )}
            >
              {`${signedCoins > 0 ? '+' : '−'}${formatNumber(Math.abs(signedCoins))}`}
            </span>
            <span className={'text-muted-foreground'}>{'coins'}</span>
          </div>
        )}

        {negotiation.clauses.length > 0 && (
          <div className={'flex flex-wrap gap-1.5'}>
            {negotiation.clauses.map((clause) => (
              <NegotiationClauseBadge key={clause.id} clause={clause} />
            ))}
          </div>
        )}
      </div>

      {isPending && isReceived && (
        <AnswerActions negotiationId={negotiation.id} />
      )}

      {isPending && !isReceived && (
        <FooterStrip>
          <span className={cn(PILL_CLASS, 'bg-warning-surface text-warning')}>
            <ClockIcon aria-hidden={true} className={'size-3.5'} />
            {`Aguardando ${counterparty.user.name}`}
          </span>
        </FooterStrip>
      )}

      {!isPending && (
        <FooterStrip>
          <span
            className={cn(
              PILL_CLASS,
              negotiation.status === 'ACCEPTED'
                ? 'bg-success-surface text-success'
                : 'bg-critical-surface text-critical',
            )}
          >
            {STATUS_LABELS[negotiation.status]}
          </span>
          {negotiation.resolvedAt && (
            <span className={'font-mono text-[11px] text-muted-foreground'}>
              {formatDateTime(negotiation.resolvedAt)}
            </span>
          )}
        </FooterStrip>
      )}
    </article>
  );
};
