import { createBrowserRouter } from 'react-router';
import { ImportScreen } from '@/features/admin/import/import-screen';
import { LeaguesScreen } from '@/features/admin/leagues/leagues-screen';
import { NationalitiesScreen } from '@/features/admin/nationalities/nationalities-screen';
import { NegotiationWindowScreen } from '@/features/admin/negotiation-window/negotiation-window-screen';
import { PlayersScreen } from '@/features/admin/players/players-screen';
import { SeasonsScreen } from '@/features/admin/seasons/seasons-screen';
import { TeamsScreen } from '@/features/admin/teams/teams-screen';
import { UsersScreen } from '@/features/admin/users/users-screen';
import { LoginScreen } from '@/features/auth/login-screen';
import { ProfileScreen } from '@/features/auth/profile-screen';
import { AppLayoutRoute } from './app-layout-route';
import { ClubDetailRoute } from './club-detail-route';
import { ClubsRoute } from './clubs-route';
import { ProtectedRoute, RequireRole, RequireSeason } from './guards';
import { HallOfFameRoute } from './hall-of-fame-route';
import { HomeRoute } from './home-route';
import { RootLayout, RouteErrorBoundary } from './layouts';
import { PlayerCompareRoute } from './player-compare-route';
import { PlayerDetailRoute } from './player-detail-route';
import { PlayersRoute } from './players-route';
import { TournamentDetailRoute } from './tournament-detail-route';
import { TournamentsRoute } from './tournaments-route';
import { TransfersRoute } from './transfers-route';

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    errorElement: <RouteErrorBoundary />,
    children: [
      { path: 'login', element: <LoginScreen /> },
      {
        element: <ProtectedRoute />,
        children: [
          {
            element: <AppLayoutRoute />,
            children: [
              {
                index: true,
                element: <HomeRoute />,
                handle: { breadcrumb: 'Dashboard' },
              },
              {
                path: 'profile',
                element: <ProfileScreen />,
                handle: { breadcrumb: 'Meu perfil' },
              },
              {
                path: 'admin',
                element: <RequireRole roles={['ADMIN']} />,
                children: [
                  {
                    path: 'users',
                    element: <UsersScreen />,
                    handle: { breadcrumb: 'Usuários' },
                  },
                  {
                    path: 'players',
                    element: <PlayersScreen />,
                    handle: { breadcrumb: 'Dados de jogadores' },
                  },
                  {
                    path: 'import',
                    element: <ImportScreen />,
                    handle: { breadcrumb: 'Importações' },
                  },
                  {
                    path: 'teams',
                    element: <TeamsScreen />,
                    handle: { breadcrumb: 'Dados de times' },
                  },
                  {
                    path: 'nationalities',
                    element: <NationalitiesScreen />,
                    handle: { breadcrumb: 'Nacionalidades' },
                  },
                  {
                    path: 'leagues',
                    element: <LeaguesScreen />,
                    handle: { breadcrumb: 'Ligas' },
                  },
                ],
              },
              {
                path: 'seasons',
                element: <SeasonsScreen />,
                handle: { breadcrumb: 'Temporadas' },
              },
              {
                element: <RequireSeason />,
                children: [
                  {
                    path: 'teams',
                    element: <ClubsRoute />,
                    handle: { breadcrumb: 'Times' },
                  },
                  {
                    path: 'players',
                    element: <PlayersRoute />,
                    handle: { breadcrumb: 'Jogadores' },
                  },
                  {
                    path: 'players/compare',
                    element: <PlayerCompareRoute />,
                    handle: {
                      breadcrumb: 'Comparar',
                      back: { label: 'Jogadores', to: '/players' },
                    },
                  },
                  {
                    path: 'players/:id',
                    element: <PlayerDetailRoute />,
                    handle: {
                      breadcrumb: 'Jogador',
                      back: { label: 'Jogadores', to: '/players' },
                    },
                  },
                  {
                    path: 'teams/:id',
                    element: <ClubDetailRoute />,
                    handle: {
                      breadcrumb: 'Time',
                      back: { label: 'Times', to: '/teams' },
                    },
                  },
                  {
                    path: 'tournaments',
                    element: <TournamentsRoute />,
                    handle: { breadcrumb: 'Torneios' },
                  },
                  {
                    path: 'tournaments/:id',
                    element: <TournamentDetailRoute />,
                    handle: {
                      breadcrumb: 'Torneio',
                      back: { label: 'Torneios', to: '/tournaments' },
                    },
                  },
                  {
                    path: 'hall-of-fame',
                    element: <HallOfFameRoute />,
                    handle: { breadcrumb: 'Hall da Fama' },
                  },
                  {
                    path: 'market',
                    element: <TransfersRoute />,
                    handle: { breadcrumb: 'Mercado' },
                  },
                  {
                    element: <RequireRole roles={['ADMIN']} />,
                    children: [
                      {
                        path: 'admin/negotiation-window',
                        element: <NegotiationWindowScreen />,
                        handle: { breadcrumb: 'Janela de negociação' },
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
]);
