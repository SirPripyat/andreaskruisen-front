import { lazy, Suspense } from 'react';
import { useIsMobile } from '@/hooks';

const DesktopHallOfFameScreen = lazy(() =>
  import('@/apps/desktop/features/hall-of-fame').then((module) => ({
    default: module.HallOfFameScreen,
  })),
);

const MobileHallOfFameScreen = lazy(() =>
  import('@/apps/mobile/features/hall-of-fame').then((module) => ({
    default: module.HallOfFameScreen,
  })),
);

export const HallOfFameRoute = () => {
  const isMobile = useIsMobile();

  return (
    <Suspense fallback={null}>
      {isMobile ? <MobileHallOfFameScreen /> : <DesktopHallOfFameScreen />}
    </Suspense>
  );
};
