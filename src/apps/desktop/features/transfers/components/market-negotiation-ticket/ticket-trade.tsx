import { ArrowRightLeftIcon } from 'lucide-react';
import type { NegotiationPlayerSummary } from '@/features/season/negotiations';
import { TradeSide } from './trade-side';

type TicketTradeProps = {
  playersIn: NegotiationPlayerSummary[];
  playersOut: NegotiationPlayerSummary[];
};

export const TicketTrade = ({ playersIn, playersOut }: TicketTradeProps) => (
  <div
    className={
      'grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2.5 rounded-xl bg-background/45 p-3.5'
    }
  >
    <TradeSide
      label={'Você recebe'}
      labelClassName={'text-success'}
      players={playersIn}
      align={'start'}
    />
    <span
      className={
        'grid size-7.5 place-items-center rounded-full border bg-card text-accent'
      }
    >
      <ArrowRightLeftIcon
        aria-hidden={true}
        className={'size-3.5'}
        strokeWidth={2.25}
      />
    </span>
    <TradeSide
      label={'Você envia'}
      labelClassName={'text-critical'}
      players={playersOut}
      align={'end'}
    />
  </div>
);
