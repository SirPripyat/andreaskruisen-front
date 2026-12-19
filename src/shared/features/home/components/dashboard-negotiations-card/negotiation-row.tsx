import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router';
import { formatDateTime } from '@/lib';
import type { DashboardNegotiation } from '../../types';
import { describeOffer } from '../../utils';

type NegotiationRowProps = {
  negotiation: DashboardNegotiation;
};

export const NegotiationRow = ({ negotiation }: NegotiationRowProps) => (
  <Link
    to={`/market?tab=negotiations`}
    className={
      'flex items-center gap-2.5 rounded-xl border px-3.5 py-3 text-[13px] hover:bg-muted/50'
    }
  >
    <div className="flex flex-col gap-1">
      <span className={'min-w-0 flex-1 truncate'}>
        <b>{negotiation.proposingSquad.team.name}</b>
        {` · ${negotiation.proposingSquad.user.name} quer `}
        <b>{describeOffer(negotiation.incomingPlayers) || 'negociar'}</b>
      </span>

      <span className={'shrink-0 font-mono text-[11px] text-muted-foreground'}>
        {formatDateTime(negotiation.createdAt)}
      </span>
    </div>

    <ChevronRight className="ml-auto text-zinc-300 size-4" />
  </Link>
);
