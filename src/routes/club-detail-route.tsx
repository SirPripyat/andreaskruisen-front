import { lazy, Suspense } from 'react';
import { useIsMobile } from '@/hooks';

const DesktopClubDetailScreen = lazy(() =>
  import('@/apps/desktop/features/clubs').then((module) => ({
    default: module.ClubDetailScreen,
  })),
);

const MobileClubDetailScreen = lazy(() =>
  import('@/apps/mobile/features/clubs').then((module) => ({
    default: module.ClubDetailScreen,
  })),
);

export const ClubDetailRoute = () => {
  const isMobile = useIsMobile();

  return (
    <Suspense fallback={null}>
      {isMobile ? <MobileClubDetailScreen /> : <DesktopClubDetailScreen />}
    </Suspense>
  );
};
