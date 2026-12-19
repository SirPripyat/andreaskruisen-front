import type { LucideIcon } from 'lucide-react';
import { Cpu as CpuIcon, HandshakeIcon } from 'lucide-react';

export const NEGOTIATE_MODES = ['direct', 'cpu'] as const;
export type NegotiateMode = (typeof NEGOTIATE_MODES)[number];

export type MarketOperation = {
  mode: NegotiateMode;
  title: string;
  description: string;
  icon: LucideIcon;
  tileClassName: string;
};

// As duas operações do mercado: aparecem no menu "Nova operação" e no estado
// vazio, e cada uma abre o NegotiateDrawer já no modo certo.
export const MARKET_OPERATIONS: MarketOperation[] = [
  {
    mode: 'direct',
    title: 'Negociação direta',
    description:
      'Proponha uma troca com outro técnico, com moedas e cláusulas.',
    icon: HandshakeIcon,
    tileClassName: 'bg-accent-surface text-accent',
  },
  {
    mode: 'cpu',
    title: 'Transferência de mercado',
    description: 'Compre ou venda jogadores direto com a CPU.',
    icon: CpuIcon,
    tileClassName: 'bg-info-surface text-info',
  },
];
