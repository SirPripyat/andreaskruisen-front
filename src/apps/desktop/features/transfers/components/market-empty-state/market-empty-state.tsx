import { ArrowRightLeftIcon } from 'lucide-react';
import {
  MARKET_OPERATIONS,
  type NegotiateMode,
} from '@/shared/features/transfers';
import { OperationCard } from './operation-card';

type MarketEmptyStateProps = {
  isWindowClosed: boolean;
  canOperate: boolean;
  onStart: (mode: NegotiateMode) => void;
};

export const MarketEmptyState = ({
  isWindowClosed,
  canOperate,
  onStart,
}: MarketEmptyStateProps) => (
  <section
    className={
      'flex flex-wrap items-center gap-12 rounded-3xl border-[1.5px] border-border-strong border-dashed bg-background/40 p-12'
    }
  >
    <div className={'flex flex-[1_1_340px] flex-col items-start gap-4.5'}>
      <span
        className={
          'grid size-22 place-items-center rounded-full bg-accent-surface text-accent'
        }
      >
        <ArrowRightLeftIcon
          aria-hidden={true}
          className={'size-11'}
          strokeWidth={1.5}
        />
      </span>
      <h2
        className={
          'font-black font-display text-[44px] uppercase leading-[0.95]'
        }
      >
        {'Nenhuma transferência ainda'}
      </h2>
      <p className={'max-w-105 text-base text-muted-foreground leading-normal'}>
        {isWindowClosed
          ? 'As trocas da temporada aparecem aqui, dia a dia, assim que a primeira janela abrir.'
          : 'As trocas da janela aparecem aqui, dia a dia. Que tal abrir a primeira?'}
      </p>
    </div>

    <ul className={'grid flex-[1_1_480px] grid-cols-2 gap-3'}>
      {MARKET_OPERATIONS.map((operation) => (
        <li key={operation.mode}>
          <OperationCard
            operation={operation}
            disabled={!canOperate}
            onClick={() => onStart(operation.mode)}
          />
        </li>
      ))}
    </ul>
  </section>
);
