import { formatNumber } from '@/lib';
import type { BiggestTransfer } from '../../utils';
import { StatCell } from './stat-cell';

type BiggestTransferStatProps = {
  biggest: BiggestTransfer | null;
};

export const BiggestTransferStat = ({ biggest }: BiggestTransferStatProps) => (
  <StatCell
    label={'Maior transferência'}
    value={biggest?.player?.name ?? '—'}
    sub={
      biggest ? (
        <>
          {`${biggest.from.name} → ${biggest.to.name} · `}
          <span className={'font-semibold text-value'}>
            {formatNumber(biggest.cost)}
          </span>
        </>
      ) : (
        'nenhuma troca com coins ainda'
      )
    }
  />
);
