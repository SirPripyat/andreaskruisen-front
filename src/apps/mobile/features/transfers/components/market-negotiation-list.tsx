import { SectionTitle } from '@/apps/mobile/components';
import { Skeleton } from '@/components/ui';
import { getErrorMessage } from '@/lib';
import { useMarketNegotiationSections } from '@/shared/features/transfers';
import { MarketNegotiationCard } from './market-negotiation-card';

const SKELETON_COUNT = 2;

export const MarketNegotiationList = () => {
  const { sections, hasNegotiations, isPending, isError, error } =
    useMarketNegotiationSections();

  if (isPending) {
    return (
      <div className={'flex flex-col gap-2.5'}>
        {Array.from({ length: SKELETON_COUNT }, (_, index) => (
          <Skeleton
            // biome-ignore lint/suspicious/noArrayIndexKey: fixed-size placeholder list, order never changes
            key={index}
            className={'h-56 w-full rounded-2xl'}
          />
        ))}
      </div>
    );
  }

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

  return (
    <div className={'flex flex-col gap-6'}>
      {sections.map((section) => (
        <section key={section.key} className={'flex flex-col gap-2.5'}>
          <SectionTitle title={section.title} count={section.count} />

          {section.negotiations.map((negotiation) => (
            <MarketNegotiationCard
              key={`${negotiation.direction}-${negotiation.id}`}
              negotiation={negotiation}
            />
          ))}
        </section>
      ))}
    </div>
  );
};
