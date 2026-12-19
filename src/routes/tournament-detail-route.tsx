import { lazy, Suspense } from 'react';
import { useIsMobile } from '@/hooks';

const DesktopTournamentDetailScreen = lazy(() =>
  import('@/apps/desktop/features/tournaments').then((module) => ({
    default: module.TournamentDetailScreen,
  })),
);

const MobileTournamentDetailScreen = lazy(() =>
  import('@/apps/mobile/features/tournaments').then((module) => ({
    default: module.TournamentDetailScreen,
  })),
);

export const TournamentDetailRoute = () => {
  const isMobile = useIsMobile();

  return (
    <Suspense fallback={null}>
      {isMobile ? (
        <MobileTournamentDetailScreen />
      ) : (
        <DesktopTournamentDetailScreen />
      )}
    </Suspense>
  );
};
