import {
  type DirectedNegotiation,
  getNegotiationPerspective,
} from '@/features/season/transfers';
import { cn } from '@/lib';
import { TicketAnswerActions } from './ticket-answer-actions';
import { TicketAwaitingReply } from './ticket-awaiting-reply';
import { TicketHeader } from './ticket-header';
import { TicketTerms } from './ticket-terms';
import { TicketTrade } from './ticket-trade';

type MarketNegotiationTicketProps = {
  negotiation: DirectedNegotiation;
};

export const MarketNegotiationTicket = ({
  negotiation,
}: MarketNegotiationTicketProps) => {
  const { isReceived, counterparty, playersIn, playersOut, signedCoins } =
    getNegotiationPerspective(negotiation);

  return (
    <article
      className={cn(
        'flex flex-col overflow-hidden rounded-2xl border bg-card',
        isReceived &&
          'border-border-strong shadow-[inset_0_3px_0_var(--color-warning)]',
      )}
    >
      <TicketHeader
        counterparty={counterparty}
        isReceived={isReceived}
        createdAt={negotiation.createdAt}
      />

      <div className={'flex flex-1 flex-col gap-3 px-4 pb-4'}>
        <TicketTrade playersIn={playersIn} playersOut={playersOut} />
        {(signedCoins !== 0 || negotiation.clauses.length > 0) && (
          <TicketTerms
            signedCoins={signedCoins}
            clauses={negotiation.clauses}
          />
        )}
      </div>

      {isReceived ? (
        <TicketAnswerActions negotiationId={negotiation.id} />
      ) : (
        <TicketAwaitingReply userName={counterparty.user.name} />
      )}
    </article>
  );
};
