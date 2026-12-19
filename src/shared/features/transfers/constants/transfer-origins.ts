import type { LucideIcon } from 'lucide-react';
import { Cpu as CpuIcon, HandshakeIcon } from 'lucide-react';
import type { TransferOriginType } from '@/features/season/transfers';

type TransferOriginMeta = {
  label: string;
  icon: LucideIcon;
  tileClassName: string;
};

export const TRANSFER_ORIGINS: Record<TransferOriginType, TransferOriginMeta> =
  {
    NEGOTIATION: {
      label: 'Negociação',
      icon: HandshakeIcon,
      tileClassName: 'bg-accent-surface text-accent',
    },
    MARKET: {
      label: 'Mercado',
      icon: CpuIcon,
      tileClassName: 'bg-info-surface text-info',
    },
  };
