import type { DirectedNegotiation } from '@/features/season/transfers';
import { NegotiationClauseBadge } from '@/shared/features/transfers';
import { TicketCoins } from './ticket-coins';

type TicketTermsProps = {
  signedCoins: number;
  clauses: DirectedNegotiation['clauses'];
};

// Moedas à esquerda, cláusulas à direita.
export const TicketTerms = ({ signedCoins, clauses }: TicketTermsProps) => (
  <div className={'flex flex-wrap items-center gap-2'}>
    {signedCoins !== 0 && <TicketCoins signedCoins={signedCoins} />}
    <span className={'flex-1'} />
    {clauses.map((clause) => (
      <NegotiationClauseBadge key={clause.id} clause={clause} />
    ))}
  </div>
);
