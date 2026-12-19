import { TeamCrest } from '@/components';
import {
  type DirectedNegotiation,
  getNegotiationPerspective,
} from '@/features/season/transfers';
import { summarizeNegotiation } from '../../utils';
import { ClosedNegotiationStatus } from './closed-negotiation-status';

type MarketClosedNegotiationRowProps = {
  negotiation: DirectedNegotiation;
};

export const MarketClosedNegotiationRow = ({
  negotiation,
}: MarketClosedNegotiationRowProps) => {
  const { counterparty } = getNegotiationPerspective(negotiation);

  return (
    <li
      className={
        'flex min-h-15 items-center gap-3 border-b px-4 py-3 last:border-b-0'
      }
    >
      <span
        className={
          'grid size-8 shrink-0 place-items-center rounded-lg bg-muted'
        }
      >
        <TeamCrest size={'sm'} crestUrl={counterparty.team.crestUrl} />
      </span>
      <span className={'flex min-w-0 flex-1 flex-col gap-0.5'}>
        <span className={'truncate font-semibold text-sm'}>
          {`${counterparty.team.name} · ${counterparty.user.name}`}
        </span>
        <span className={'truncate text-muted-foreground text-xs'}>
          {summarizeNegotiation(negotiation)}
        </span>
      </span>
      <ClosedNegotiationStatus
        status={negotiation.status}
        resolvedAt={negotiation.resolvedAt}
      />
    </li>
  );
};
