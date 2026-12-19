import { lazy, Suspense } from 'react';
import { useIsMobile } from '@/hooks';

const DesktopTournamentsScreen = lazy(() =>
  import('@/apps/desktop/features/tournaments').then((module) => ({
    default: module.TournamentsScreen,
  })),
);

const MobileTournamentsScreen = lazy(() =>
  import('@/apps/mobile/features/tournaments').then((module) => ({
    default: module.TournamentsScreen,
  })),
);

export const TournamentsRoute = () => {
  const isMobile = useIsMobile();

  return (
    <Suspense fallback={null}>
      {isMobile ? <MobileTournamentsScreen /> : <DesktopTournamentsScreen />}
    </Suspense>
  );
};
