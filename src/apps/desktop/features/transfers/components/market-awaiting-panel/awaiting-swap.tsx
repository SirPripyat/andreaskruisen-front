import { ArrowRightLeftIcon } from 'lucide-react';
import type { NegotiationPlayerSummary } from '@/features/season/negotiations';
import { SwapSide } from './swap-side';

type AwaitingSwapProps = {
  playersIn: NegotiationPlayerSummary[];
  playersOut: NegotiationPlayerSummary[];
};

export const AwaitingSwap = ({ playersIn, playersOut }: AwaitingSwapProps) => (
  <div
    className={
      'grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2.5 rounded-xl bg-black/18 p-3.5'
    }
  >
    <SwapSide label={'Você recebe'} players={playersIn} align={'start'} />
    <span
      className={
        'grid size-7.5 place-items-center rounded-full bg-white text-accent'
      }
    >
      <ArrowRightLeftIcon
        aria-hidden={true}
        className={'size-3.75'}
        strokeWidth={2.25}
      />
    </span>
    <SwapSide label={'Você envia'} players={playersOut} align={'end'} />
  </div>
);
