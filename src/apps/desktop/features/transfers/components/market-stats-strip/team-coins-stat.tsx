import { formatNumber } from '@/lib';
import { StatCell } from './stat-cell';

type TeamCoinsStatProps = {
  coins: number | undefined;
};

export const TeamCoinsStat = ({ coins }: TeamCoinsStatProps) => (
  <StatCell
    label={'Saldo do seu time'}
    value={coins === undefined ? '—' : formatNumber(coins)}
    valueClassName={'text-value'}
    sub={'coins disponíveis'}
  />
);
