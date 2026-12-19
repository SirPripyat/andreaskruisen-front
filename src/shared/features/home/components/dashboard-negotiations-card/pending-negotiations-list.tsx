import type { DashboardNegotiation } from '../../types';
import { FeaturedNegotiation } from './featured-negotiation';
import { NegotiationRow } from './negotiation-row';

type PendingNegotiationsListProps = {
  negotiations: DashboardNegotiation[];
};

export const PendingNegotiationsList = ({
  negotiations,
}: PendingNegotiationsListProps) => {
  const [featured, second] = negotiations;

  if (!featured)
    return (
      <p className={'text-muted-foreground text-sm'}>
        {'Nenhuma proposta pendente.'}
      </p>
    );

  return (
    <div className={'flex flex-col gap-2.5'}>
      <FeaturedNegotiation negotiation={featured} />
      {second && <NegotiationRow negotiation={second} />}
    </div>
  );
};
