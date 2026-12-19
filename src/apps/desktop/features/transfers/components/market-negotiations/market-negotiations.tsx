import { getErrorMessage } from '@/lib';
import {
  type NegotiationSection,
  useMarketNegotiationSections,
} from '@/shared/features/transfers';
import { ClosedNegotiationsSection } from './closed-negotiations-section';
import { NegotiationsSkeleton } from './negotiations-skeleton';
import { TicketNegotiationsSection } from './ticket-negotiations-section';

export const MarketNegotiations = () => {
  const { sections, hasNegotiations, isPending, isError, error } =
    useMarketNegotiationSections();

  if (isPending) return <NegotiationsSkeleton />;

  if (isError) {
    return (
      <p className={'text-destructive text-sm'}>
        {getErrorMessage(error, 'Não foi possível carregar as negociações.')}
      </p>
    );
  }

  if (!hasNegotiations) {
    return (
      <p className={'text-muted-foreground text-sm'}>
        {'Nenhuma negociação nesta temporada.'}
      </p>
    );
  }

  const find = (key: NegotiationSection['key']) =>
    sections.find((section) => section.key === key);

  const received = find('received');
  const sent = find('sent');
  const closed = find('closed');

  return (
    <div className={'flex flex-col gap-6'}>
      {received && <TicketNegotiationsSection section={received} />}
      {sent && <TicketNegotiationsSection section={sent} />}
      {closed && <ClosedNegotiationsSection section={closed} />}
    </div>
  );
};
