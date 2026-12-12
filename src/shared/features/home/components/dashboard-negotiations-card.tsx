import { ArrowLeftRightIcon, ChevronRightIcon, CoinsIcon } from 'lucide-react';
import { Link } from 'react-router';
import { Button, Card, Skeleton } from '@/components/ui';
import { useAcceptNegotiation } from '@/features/season/negotiations';
import { formatDateTime, formatNumber } from '@/lib';
import type { DashboardNegotiation, DashboardNegotiations } from '../types';

type DashboardNegotiationsCardProps = {
  negotiations?: DashboardNegotiations;
  isPending: boolean;
};

type NegotiationPlayer = DashboardNegotiation['outgoingPlayers'][number];

type OfferSideProps = {
  label: string;
  players: NegotiationPlayer[];
  coins: number | null;
  align: 'start' | 'end';
};

const CARD_CLASS = 'gap-4 rounded-2xl p-5 md:p-6';

const RECEIVED_PATH = '/transfers?tab=negotiations';

const describeOffer = (players: NegotiationPlayer[]) =>
  players.map((player) => player.name).join(', ');

// As negociações do dashboard são todas recebidas (eu sou o alvo):
// outgoingPlayers saem de quem propõe e vêm pra mim, incomingPlayers saem de
// mim. coinAmount positivo = quem propõe paga (eu recebo).
const OfferSide = ({ label, players, coins, align }: OfferSideProps) => (
  <div
    className={`flex min-w-0 flex-1 flex-col ${align === 'end' ? 'items-end text-right' : ''}`}
  >
    <span className={'text-[11px] text-muted-foreground'}>{label}</span>
    <span className={'w-full truncate font-semibold text-[13px]'}>
      {players.length > 0 ? describeOffer(players) : '—'}
    </span>
    {coins !== null && coins > 0 && (
      <span
        className={
          'inline-flex items-center gap-1 font-mono font-semibold text-[11px]'
        }
      >
        <CoinsIcon className={'size-3 text-value'} />
        {formatNumber(coins)}
      </span>
    )}
  </div>
);

const FeaturedNegotiation = ({
  negotiation,
}: {
  negotiation: DashboardNegotiation;
}) => {
  const { mutate: accept, isPending: isAccepting } = useAcceptNegotiation();

  return (
    <div className={'flex flex-col gap-3 rounded-xl border p-3.5'}>
      <div
        className={
          'flex items-center justify-between gap-2 text-muted-foreground text-xs'
        }
      >
        <span className={'truncate'}>
          <b className={'text-foreground'}>
            {negotiation.proposingSquad.team.name}
          </b>
          {` · ${negotiation.proposingSquad.user.name}`}
        </span>
        <span className={'shrink-0 font-mono text-[11px]'}>
          {formatDateTime(negotiation.createdAt)}
        </span>
      </div>

      <div className={'flex items-center gap-2'}>
        <OfferSide
          label={'Você envia'}
          players={negotiation.incomingPlayers}
          coins={
            negotiation.coinAmount === null ? null : -negotiation.coinAmount
          }
          align={'start'}
        />
        <ArrowLeftRightIcon
          className={'size-4 shrink-0 text-muted-foreground'}
        />
        <OfferSide
          label={'Você recebe'}
          players={negotiation.outgoingPlayers}
          coins={negotiation.coinAmount}
          align={'end'}
        />
      </div>

      <div className={'flex gap-2'}>
        <Button
          className={'h-10 flex-1'}
          disabled={isAccepting}
          onClick={() => accept(negotiation.id)}
        >
          {isAccepting ? 'Aceitando...' : 'Aceitar'}
        </Button>
        <Button
          variant={'outline'}
          className={'h-10 flex-1'}
          nativeButton={false}
          render={<Link to={RECEIVED_PATH} />}
        >
          {'Ver proposta'}
        </Button>
      </div>
    </div>
  );
};

export const DashboardNegotiationsCard = ({
  negotiations,
  isPending,
}: DashboardNegotiationsCardProps) => {
  if (isPending || !negotiations) {
    return (
      <Card className={CARD_CLASS}>
        <Skeleton className={'h-5 w-40'} />
        <Skeleton className={'h-32 w-full'} />
        <Skeleton className={'h-10 w-full'} />
      </Card>
    );
  }

  const { pendingCount, latestPending } = negotiations;
  const [featured, ...others] = latestPending;

  return (
    <Card className={CARD_CLASS}>
      <div className={'flex items-center justify-between gap-2'}>
        <h2 className={'font-semibold text-sm'}>{'Negociações'}</h2>

        {pendingCount > 0 && (
          <span
            className={
              'shrink-0 rounded-full bg-warning-surface px-2.5 py-0.5 font-semibold text-warning text-xs'
            }
          >
            {`${pendingCount} aguardando você`}
          </span>
        )}
      </div>

      {!featured ? (
        <p className={'text-muted-foreground text-sm'}>
          {'Nenhuma proposta pendente.'}
        </p>
      ) : (
        <div className={'flex flex-col gap-2.5'}>
          <FeaturedNegotiation negotiation={featured} />

          {others.map((negotiation) => (
            <Link
              key={negotiation.id}
              to={RECEIVED_PATH}
              className={
                'flex items-center gap-2.5 rounded-xl border px-3.5 py-3 text-[13px] hover:bg-muted/50'
              }
            >
              <span className={'min-w-0 flex-1 truncate'}>
                <b>{negotiation.proposingSquad.team.name}</b>
                {` · ${negotiation.proposingSquad.user.name} quer `}
                <b>
                  {describeOffer(negotiation.incomingPlayers) || 'negociar'}
                </b>
              </span>
              <span
                className={
                  'shrink-0 font-mono text-[11px] text-muted-foreground'
                }
              >
                {formatDateTime(negotiation.createdAt)}
              </span>
            </Link>
          ))}
        </div>
      )}

      <Link
        to={RECEIVED_PATH}
        className={
          'mt-auto inline-flex min-h-8 justify-between items-center gap-1.5 font-semibold text-accent text-[13px] hover:underline'
        }
      >
        {'Todas as negociações'}
        <ChevronRightIcon className={'size-3.5'} />
      </Link>
    </Card>
  );
};
