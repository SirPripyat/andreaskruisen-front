import { lazy, Suspense } from 'react';
import { useIsMobile } from '@/hooks';

const DesktopClubDetailScreen = lazy(() =>
  import('@/features/season/team-detail').then((module) => ({
    default: module.TeamDetailScreen,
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
