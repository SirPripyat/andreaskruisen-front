import { CoinsIcon } from 'lucide-react';
import { formatSigned } from '@/lib';

type AwaitingCoinsProps = {
  // Positivo = você recebe; negativo = você paga.
  signedCoins: number;
};

export const AwaitingCoins = ({ signedCoins }: AwaitingCoinsProps) => (
  <span className={'flex items-center gap-1.5 text-[13px]'}>
    <CoinsIcon aria-hidden={true} className={'size-3.5'} />
    {signedCoins > 0 ? 'Você recebe ' : 'Você paga '}
    <span className={'font-bold font-mono'}>
      {`${formatSigned(signedCoins)} coins`}
    </span>
  </span>
);
