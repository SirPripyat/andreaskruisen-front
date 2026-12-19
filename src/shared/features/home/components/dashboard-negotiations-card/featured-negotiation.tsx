import { ArrowLeftRightIcon } from 'lucide-react';
import { Link } from 'react-router';
import { Button } from '@/components/ui';
import { useAcceptNegotiation } from '@/features/season/negotiations';
import { formatDateTime } from '@/lib';
import type { DashboardNegotiation } from '../../types';
import { OfferSide } from './offer-side';

type FeaturedNegotiationProps = {
  negotiation: DashboardNegotiation;
};

const invertCoins = (coins: number | null) => (coins === null ? null : -coins);

export const FeaturedNegotiation = ({
  negotiation,
}: FeaturedNegotiationProps) => {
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
          coins={invertCoins(negotiation.coinAmount)}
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
          render={<Link to={'/market?tab=negotiations'} />}
        >
          {'Ver proposta'}
        </Button>
      </div>
    </div>
  );
};
