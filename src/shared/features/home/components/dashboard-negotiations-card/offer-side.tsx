import { CoinsIcon } from 'lucide-react';
import { cn, formatNumber } from '@/lib';
import { describeOffer, type NegotiationPlayer } from '../../utils';

type OfferSideProps = {
  label: string;
  players: NegotiationPlayer[];
  coins: number | null;
  align: 'start' | 'end';
};

const ALIGN_CLASS: Record<OfferSideProps['align'], string> = {
  start: '',
  end: 'items-end text-right',
};

// As negociações do dashboard são todas recebidas (eu sou o alvo):
// outgoingPlayers saem de quem propõe e vêm pra mim, incomingPlayers saem de
// mim. coinAmount positivo = quem propõe paga (eu recebo).
export const OfferSide = ({ label, players, coins, align }: OfferSideProps) => (
  <div className={cn('flex min-w-0 flex-1 flex-col', ALIGN_CLASS[align])}>
    <span className={'text-[11px] text-muted-foreground'}>{label}</span>
    <span className={'w-full truncate font-semibold text-[13px]'}>
      {describeOffer(players) || '—'}
    </span>
    {coins !== null && coins > 0 && (
      <span
        className={
          'inline-flex items-center gap-1 font-mono font-semibold text-[11px]'
        }
      >
        <CoinsIcon className={'size-3 text-value'} />
        {formatNumber(coins)}
      </span>
    )}
  </div>
);
