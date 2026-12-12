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
import { FavoritesScreen } from '@/features/season/favorites/favorites-screen';
import { AppLayoutRoute } from './app-layout-route';
import { ClubDetailRoute } from './club-detail-route';
import { ClubsRoute } from './clubs-route';
import { ProtectedRoute, RequireRole, RequireSeason } from './guards';
import { HallOfFameRoute } from './hall-of-fame-route';
import { HomeRoute } from './home-route';
import { RootLayout, RouteErrorBoundary } from './layouts';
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
                    path: 'clubs',
                    element: <ClubsRoute />,
                    handle: { breadcrumb: 'Times' },
                  },
                  {
                    path: 'players/season',
                    element: <PlayersRoute />,
                    handle: { breadcrumb: 'Jogadores' },
                  },
                  {
                    path: 'players/:id',
                    element: <PlayerDetailRoute />,
                    handle: {
                      breadcrumb: 'Jogador',
                      back: { label: 'Jogadores', to: '/players/season' },
                    },
                  },
                  {
                    path: 'clubs/:id',
                    element: <ClubDetailRoute />,
                    handle: {
                      breadcrumb: 'Time',
                      back: { label: 'Times', to: '/clubs' },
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
                    path: 'transfers',
                    element: <TransfersRoute />,
                    handle: { breadcrumb: 'Mercado' },
                  },
                  {
                    path: 'favorites',
                    element: <FavoritesScreen />,
                    handle: { breadcrumb: 'Favoritos' },
                  },
                  {
                    element: <RequireRole roles={['ADMIN']} />,
                    children: [
                      {
                        path: 'negotiation-window',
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
