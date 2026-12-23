import { lazy, Suspense } from 'react';
import { useIsMobile } from '@/hooks';

const DesktopPlayerCompareScreen = lazy(() =>
  import('@/apps/desktop/features/players').then((module) => ({
    default: module.PlayerCompareScreen,
  })),
);

const MobilePlayerCompareScreen = lazy(() =>
  import('@/apps/mobile/features/players').then((module) => ({
    default: module.PlayerCompareScreen,
  })),
);

export const PlayerCompareRoute = () => {
  const isMobile = useIsMobile();

  return (
    <Suspense fallback={null}>
      {isMobile ? (
        <MobilePlayerCompareScreen />
      ) : (
        <DesktopPlayerCompareScreen />
      )}
    </Suspense>
  );
};
