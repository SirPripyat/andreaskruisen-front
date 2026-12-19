import { HandshakeIcon } from 'lucide-react';
import { lazy, Suspense } from 'react';
import { Button } from '@/components/ui';
import { useSelectedSeason } from '@/features/admin/seasons';
import type { SeasonTeam } from '@/features/admin/teams';
import { useMe } from '@/features/auth';
import { useIsMobile } from '@/hooks';
import { cn } from '@/lib';

const DesktopNegotiateDrawer = lazy(() =>
  import('@/apps/desktop/features/transfers').then((module) => ({
    default: module.NegotiateDrawer,
  })),
);
const MobileDirectNegotiationWizard = lazy(() =>
  import('@/apps/mobile/features/transfers').then((module) => ({
    default: module.DirectNegotiationWizard,
  })),
);
const MobileCpuTransferWizard = lazy(() =>
  import('@/apps/mobile/features/transfers').then((module) => ({
    default: module.CpuTransferWizard,
  })),
);

type NegotiateButtonProps = {
  playerId: string;
  team: SeasonTeam;
  compact?: boolean;
  fullWidth?: boolean;
  className?: string;
};

export const NegotiateButton = ({
  playerId,
  team,
  compact = false,
  fullWidth = false,
  className,
}: NegotiateButtonProps) => {
  const { selectedSeason } = useSelectedSeason();
  const { data: me } = useMe();
  const isMobile = useIsMobile();

  const isMyTeam = Boolean(me) && team.owner?.id === me?.id;
  // Time sem dono na temporada é CPU — negociação direta com ele sempre
  // 404a (ver ProposeNegotiationUseCase), então o botão já abre no modo de
  // troca instantânea.
  const isCounterpartCpu = !team.owner;

  const trigger = compact ? (
    <Button
      variant={'ghost'}
      size={'icon-sm'}
      aria-label={'Negociar'}
      disabled={!selectedSeason?.id}
    >
      <HandshakeIcon />
    </Button>
  ) : (
    <Button
      variant={fullWidth ? 'default' : 'outline'}
      className={cn(fullWidth && 'w-full', className)}
      disabled={!selectedSeason?.id}
    >
      <HandshakeIcon />
      {'Negociar'}
    </Button>
  );

  if (isMobile) {
    return (
      <Suspense fallback={null}>
        {isCounterpartCpu ? (
          <MobileCpuTransferWizard
            seasonId={selectedSeason?.id}
            incomingTeamId={isMyTeam ? undefined : team.id}
            outgoingPlayerId={isMyTeam ? playerId : undefined}
            incomingPlayerId={isMyTeam ? undefined : playerId}
            trigger={trigger}
          />
        ) : (
          <MobileDirectNegotiationWizard
            seasonId={selectedSeason?.id}
            targetTeamId={isMyTeam ? undefined : team.id}
            outgoingPlayerId={isMyTeam ? playerId : undefined}
            incomingPlayerId={isMyTeam ? undefined : playerId}
            trigger={trigger}
          />
        )}
      </Suspense>
    );
  }

  return (
    <Suspense fallback={null}>
      <DesktopNegotiateDrawer
        seasonId={selectedSeason?.id}
        initialMode={isCounterpartCpu ? 'cpu' : 'direct'}
        myPlayerId={isMyTeam ? playerId : undefined}
        counterpartTeamId={isMyTeam ? undefined : team.id}
        counterpartPlayerId={isMyTeam ? undefined : playerId}
        trigger={trigger}
      />
    </Suspense>
  );
};
