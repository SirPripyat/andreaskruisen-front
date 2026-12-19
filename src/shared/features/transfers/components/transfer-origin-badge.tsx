import { Badge } from '@/components/ui';
import type { TransferOriginType } from '@/features/season/transfers';
import { TRANSFER_ORIGINS } from '../constants';

export const TransferOriginBadge = ({
  originType,
  className,
}: {
  originType: TransferOriginType;
  className?: string;
}) => (
  <Badge
    variant={originType === 'MARKET' ? 'secondary' : 'outline'}
    className={className}
  >
    {TRANSFER_ORIGINS[originType].label}
  </Badge>
);
