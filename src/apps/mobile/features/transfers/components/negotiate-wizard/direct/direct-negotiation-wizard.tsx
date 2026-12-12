import { HandshakeIcon } from 'lucide-react';
import type { ReactElement } from 'react';
import {
  WizardSheet,
  WizardShell,
  WizardStepDots,
} from '@/apps/mobile/components';
import { Button, type SheetHandle } from '@/components/ui';
import { MyPlayerStep } from './my-player-step';
import { OpponentStep } from './opponent-step';
import { SendStep } from './send-step';
import { TheirPlayerStep } from './their-player-step';
import { TicketStep } from './ticket-step';
import {
  DIRECT_STEPS,
  useDirectNegotiationWizard,
} from './use-direct-negotiation-wizard';

type DirectNegotiationWizardProps = {
  seasonId: string | undefined;
  windowClosed?: boolean;
  trigger?: ReactElement;
  // Abre de fora sem state (`handle.open(null)`); sem handle nem trigger,
  // renderiza o botão padrão.
  handle?: SheetHandle;
  targetTeamId?: string;
  outgoingPlayerId?: string;
  incomingPlayerId?: string;
};

type DirectNegotiationWizardContentProps = Pick<
  DirectNegotiationWizardProps,
  'targetTeamId' | 'outgoingPlayerId' | 'incomingPlayerId'
>;

const DirectNegotiationWizardContent = ({
  targetTeamId,
  outgoingPlayerId,
  incomingPlayerId,
}: DirectNegotiationWizardContentProps) => {
  const wizard = useDirectNegotiationWizard({
    initialTargetTeamId: targetTeamId,
    initialOutgoingPlayerId: outgoingPlayerId,
    initialIncomingPlayerId: incomingPlayerId,
  });

  const {
    currentStep,
    goToStep,
    goBack,
    goNext,
    isFirstStep,
    isStepDone,
    isStepUnlocked,
    targetSquad,
  } = wizard;

  const footer =
    currentStep === 'send' ? undefined : (
      <>
        <Button
          type={'button'}
          variant={'ghost'}
          disabled={isFirstStep}
          onClick={goBack}
          className={'flex-1'}
        >
          {'Voltar'}
        </Button>
        <Button
          type={'button'}
          onClick={goNext}
          disabled={currentStep === 'opponent' && !targetSquad}
          className={'flex-1'}
        >
          {currentStep === 'ticket' ? 'Revisar' : 'Avançar'}
        </Button>
      </>
    );

  return (
    <WizardShell
      title={'Negociar'}
      isFirstStep={isFirstStep}
      onBack={goBack}
      stepDots={
        <WizardStepDots
          ariaLabel={'Passos da negociação'}
          steps={DIRECT_STEPS}
          currentStepId={currentStep}
          isStepDone={isStepDone}
          isStepUnlocked={isStepUnlocked}
          onStepClick={goToStep}
        />
      }
      footer={footer}
    >
      {currentStep === 'opponent' && <OpponentStep wizard={wizard} />}
      {currentStep === 'myPlayer' && <MyPlayerStep wizard={wizard} />}
      {currentStep === 'theirPlayer' && <TheirPlayerStep wizard={wizard} />}
      {currentStep === 'ticket' && <TicketStep wizard={wizard} />}
      {currentStep === 'send' && <SendStep wizard={wizard} />}
    </WizardShell>
  );
};

export const DirectNegotiationWizard = ({
  seasonId,
  windowClosed,
  trigger,
  handle,
  ...initialValues
}: DirectNegotiationWizardProps) => (
  <WizardSheet
    handle={handle}
    trigger={
      trigger ??
      (handle ? undefined : (
        <Button disabled={!seasonId || windowClosed}>
          <HandshakeIcon />
          {'Nova negociação'}
        </Button>
      ))
    }
  >
    <DirectNegotiationWizardContent {...initialValues} />
  </WizardSheet>
);
