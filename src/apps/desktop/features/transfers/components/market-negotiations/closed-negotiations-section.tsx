import { SectionHeading } from '@/components';
import { formatNumber } from '@/lib';
import type { NegotiationSection } from '@/shared/features/transfers';
import { MarketClosedNegotiationRow } from '../market-closed-negotiation-row';

type ClosedNegotiationsSectionProps = {
  section: NegotiationSection;
};

export const ClosedNegotiationsSection = ({
  section,
}: ClosedNegotiationsSectionProps) => (
  <section className={'flex flex-col gap-3.5'}>
    <SectionHeading title={section.title} count={formatNumber(section.count)} />
    <ul className={'overflow-hidden rounded-2xl border'}>
      {section.negotiations.map((negotiation) => (
        <MarketClosedNegotiationRow
          key={`${negotiation.direction}-${negotiation.id}`}
          negotiation={negotiation}
        />
      ))}
    </ul>
  </section>
);
