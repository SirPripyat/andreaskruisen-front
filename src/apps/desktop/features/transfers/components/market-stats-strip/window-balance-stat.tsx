import { cn, formatNumber, formatSigned } from '@/lib';
import type { MyWindowBalance } from '../../utils';
import { StatCell } from './stat-cell';

type WindowBalanceStatProps = {
  balance: MyWindowBalance;
};

export const WindowBalanceStat = ({ balance }: WindowBalanceStatProps) => (
  <StatCell
    label={'Seu saldo na janela'}
    value={formatSigned(balance.net)}
    valueClassName={cn(
      balance.net > 0 && 'text-success',
      balance.net < 0 && 'text-critical',
    )}
    sub={`gastou ${formatNumber(balance.spent)} · recebeu ${formatNumber(balance.received)}`}
  />
);
