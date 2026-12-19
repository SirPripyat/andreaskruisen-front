import { ShieldIcon } from 'lucide-react';
import { mainNavItems, type NavItem } from '@/shared/layout';

const MY_CLUB_INDEX = 3;

// "Meu clube" é exclusivo do mobile: entra entre Mercado e Jogadores quando o
// usuário tem time.
export const buildMobileNavItems = (teamId?: string | null): NavItem[] =>
  teamId
    ? [
        ...mainNavItems.slice(0, MY_CLUB_INDEX),
        { title: 'Meu clube', url: `/teams/${teamId}`, icon: ShieldIcon },
        ...mainNavItems.slice(MY_CLUB_INDEX),
      ]
    : mainNavItems;
