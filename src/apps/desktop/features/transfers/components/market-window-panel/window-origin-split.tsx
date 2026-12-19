import { OriginLegend } from './origin-legend';

type WindowOriginSplitProps = {
  marketCount: number;
  negotiationCount: number;
};

export const WindowOriginSplit = ({
  marketCount,
  negotiationCount,
}: WindowOriginSplitProps) => (
  <div className={'flex flex-col gap-2'}>
    <div
      aria-hidden={true}
      className={'flex h-2 gap-0.75 overflow-hidden rounded-full'}
    >
      {marketCount > 0 && (
        <span className={'bg-info'} style={{ flex: marketCount }} />
      )}
      {negotiationCount > 0 && (
        <span className={'bg-accent'} style={{ flex: negotiationCount }} />
      )}
    </div>
    <div className={'flex flex-wrap gap-4.5 text-xs'}>
      <OriginLegend
        label={'Mercado (CPU)'}
        count={marketCount}
        dotClassName={'bg-info'}
      />
      <OriginLegend
        label={'Negociação direta'}
        count={negotiationCount}
        dotClassName={'bg-accent'}
      />
    </div>
  </div>
);
