import { CoinsIcon } from 'lucide-react';
import { cn, formatSigned } from '@/lib';

type TicketCoinsProps = {
  // Positivo = você recebe; negativo = você paga.
  signedCoins: number;
};

export const TicketCoins = ({ signedCoins }: TicketCoinsProps) => (
  <span className={'inline-flex items-center gap-1.5 text-[13px]'}>
    <CoinsIcon aria-hidden={true} className={'size-3.5 text-value'} />
    <span className={'text-muted-foreground'}>
      {signedCoins > 0 ? 'Você recebe' : 'Você paga'}
    </span>
    <span
      className={cn(
        'font-mono font-semibold tabular-nums',
        signedCoins > 0 ? 'text-success' : 'text-critical',
      )}
    >
      {formatSigned(signedCoins)}
    </span>
    <span className={'text-muted-foreground'}>{'coins'}</span>
  </span>
);
