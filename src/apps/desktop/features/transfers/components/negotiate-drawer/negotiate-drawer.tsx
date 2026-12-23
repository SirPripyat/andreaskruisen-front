import { HandshakeIcon } from 'lucide-react';
import { type ReactElement, useEffect, useState } from 'react';
import { Button, Sheet, SheetContent, SheetTrigger } from '@/components/ui';
import { useNegotiationWindowStatus } from '@/features/admin/negotiation-window';
import { useMe } from '@/features/auth';
import type { NegotiateMode } from '@/shared/features/transfers';
import { CpuTransferForm } from './cpu-transfer-form';
import { DirectNegotiationForm } from './direct-negotiation-form';
import { NegotiateDrawerHeader } from './negotiate-drawer-header';

type NegotiateDrawerProps = {
  seasonId: string | undefined;
  windowClosed?: boolean;
  trigger?: ReactElement;
  // Contexto fixo (ex.: botão "Negociar" de um jogador específico — ver
  // NegotiateButton) já sabe se o outro lado é CPU ou participante, então
  // chega aqui com o modo certo e o time/jogador pré-selecionados.
  initialMode?: NegotiateMode;
  counterpartTeamId?: string;
  myPlayerId?: string;
  counterpartPlayerId?: string;
  // Controle externo (ex.: botão "Nova operação" do desktop): sem trigger, o
  // drawer abre só por esse open.
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

export const NegotiateDrawer = ({
  seasonId,
  windowClosed,
  trigger,
  initialMode = 'direct',
  counterpartTeamId,
  myPlayerId,
  counterpartPlayerId,
  open: controlledOpen,
  onOpenChange,
}: NegotiateDrawerProps) => {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(false);
  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : uncontrolledOpen;
  const setOpen = (value: boolean) =>
    isControlled ? onOpenChange?.(value) : setUncontrolledOpen(value);
  const [mode, setMode] = useState<NegotiateMode>(initialMode);
  const { data: me } = useMe();
  const { data: windowStatus } = useNegotiationWindowStatus(open);
  const isAdmin = me?.role === 'ADMIN';
  const openWindow = windowStatus?.open ?? null;

  useEffect(() => {
    if (open) setMode(initialMode);
  }, [open, initialMode]);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      {(trigger || !isControlled) && (
        <SheetTrigger
          render={
            trigger ?? (
              <Button
                disabled={
                  !seasonId || windowClosed || (!isAdmin && !me?.teamId)
                }
              >
                <HandshakeIcon />
                {'Negociar'}
              </Button>
            )
          }
        />
      )}
      <SheetContent
        showCloseButton={false}
        className={
          'gap-0 bg-card data-[side=right]:sm:w-full data-[side=right]:sm:max-w-3xl'
        }
      >
        <NegotiateDrawerHeader
          kicker={
            openWindow
              ? `Janela #${openWindow.sequence} aberta`
              : 'Janela fechada'
          }
          mode={mode}
          modeLocked={Boolean(counterpartTeamId)}
          onModeChange={setMode}
        />

        {mode === 'direct' ? (
          <DirectNegotiationForm
            open={open}
            targetTeamId={counterpartTeamId}
            outgoingPlayerId={myPlayerId}
            incomingPlayerId={counterpartPlayerId}
            onSuccess={() => setOpen(false)}
          />
        ) : (
          <CpuTransferForm
            open={open}
            incomingTeamId={counterpartTeamId}
            outgoingPlayerId={myPlayerId}
            incomingPlayerId={counterpartPlayerId}
            onSuccess={() => setOpen(false)}
          />
        )}
      </SheetContent>
    </Sheet>
  );
};
