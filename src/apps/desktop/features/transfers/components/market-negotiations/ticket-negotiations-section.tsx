import { SectionHeading } from '@/components';
import { formatNumber } from '@/lib';
import type { NegotiationSection } from '@/shared/features/transfers';
import { MarketNegotiationTicket } from '../market-negotiation-ticket';
import { TICKET_GRID_CLASS } from './negotiations-constants';

type TicketNegotiationsSectionProps = {
  section: NegotiationSection;
};

// Propostas em aberto (recebidas ou enviadas) em grade de tickets.
export const TicketNegotiationsSection = ({
  section,
}: TicketNegotiationsSectionProps) => (
  <section className={'flex flex-col gap-3.5'}>
    <SectionHeading title={section.title} count={formatNumber(section.count)} />
    <div className={TICKET_GRID_CLASS}>
      {section.negotiations.map((negotiation) => (
        <MarketNegotiationTicket
          key={negotiation.id}
          negotiation={negotiation}
        />
      ))}
    </div>
  </section>
);
