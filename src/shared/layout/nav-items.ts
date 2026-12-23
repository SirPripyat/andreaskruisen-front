import {
  ArrowLeftRightIcon,
  AwardIcon,
  CalendarRangeIcon,
  DoorOpenIcon,
  FlagIcon,
  GitCompareArrowsIcon,
  LayoutDashboardIcon,
  type LucideIcon,
  ShieldIcon,
  TrophyIcon,
  UploadIcon,
  UserRoundIcon,
  UsersIcon,
} from 'lucide-react';
import type { UserRole } from '@/features/admin';

export type NavItem = {
  title: string;
  url: string;
  icon: LucideIcon;
};

export type AdminNavItem = NavItem & {
  roles: UserRole[];
};

export const mainNavItems: NavItem[] = [
  { title: 'Dashboard', url: '/', icon: LayoutDashboardIcon },
  { title: 'Torneios', url: '/tournaments', icon: TrophyIcon },
  { title: 'Mercado', url: '/market', icon: ArrowLeftRightIcon },
  { title: 'Jogadores', url: '/players', icon: UserRoundIcon },
  {
    title: 'Comparar jogadores',
    url: '/players/compare',
    icon: GitCompareArrowsIcon,
  },
  { title: 'Hall da Fama', url: '/hall-of-fame', icon: AwardIcon },
  { title: 'Temporada', url: '/seasons', icon: CalendarRangeIcon },
  { title: 'Times', url: '/teams', icon: ShieldIcon },
];

const adminBaseNavItems: NavItem[] = [
  { title: 'Usuários', url: '/admin/users', icon: UsersIcon },
  {
    title: 'Jogadores (cadastro)',
    url: '/admin/players',
    icon: UserRoundIcon,
  },
  {
    title: 'Times (cadastro)',
    url: '/admin/teams',
    icon: ShieldIcon,
  },
  {
    title: 'Nacionalidades',
    url: '/admin/nationalities',
    icon: FlagIcon,
  },
  {
    title: 'Ligas',
    url: '/admin/leagues',
    icon: TrophyIcon,
  },
  { title: 'Importações', url: '/admin/import', icon: UploadIcon },
  {
    title: 'Janela de negociação',
    url: '/admin/negotiation-window',
    icon: DoorOpenIcon,
  },
];

export const adminNavItems: AdminNavItem[] = adminBaseNavItems.map((item) => ({
  ...item,
  roles: ['ADMIN'],
}));

export const isRouteActive = (pathname: string, url: string) =>
  url === '/'
    ? pathname === '/'
    : pathname === url || pathname.startsWith(`${url}/`);

// A url mais específica que casa com a rota vence (ex.: /teams/:id ganha de
// /teams), garantindo um único item ativo.
export const findActiveNavUrl = (pathname: string, urls: string[]) =>
  urls
    .filter((url) => isRouteActive(pathname, url))
    .sort((a, b) => b.length - a.length)[0];
