import { Cpu as CpuIcon } from 'lucide-react';
import type { ReactElement } from 'react';
import {
  WizardSheet,
  WizardShell,
  WizardStepDots,
} from '@/apps/mobile/components';
import { Button, type SheetHandle } from '@/components/ui';
import { ConfirmStep } from './confirm-step';
import { IncomingStep } from './incoming-step';
import { OutgoingStep } from './outgoing-step';
import { CPU_STEPS, useCpuTransferWizard } from './use-cpu-transfer-wizard';

type CpuTransferWizardProps = {
  seasonId: string | undefined;
  windowClosed?: boolean;
  trigger?: ReactElement;
  // Abre de fora sem state (`handle.open(null)`); sem handle nem trigger,
  // renderiza o botão padrão.
  handle?: SheetHandle;
  incomingTeamId?: string;
  outgoingPlayerId?: string;
  incomingPlayerId?: string;
};

type CpuTransferWizardContentProps = Pick<
  CpuTransferWizardProps,
  'incomingTeamId' | 'outgoingPlayerId' | 'incomingPlayerId'
>;

const CpuTransferWizardContent = ({
  incomingTeamId,
  outgoingPlayerId,
  incomingPlayerId,
}: CpuTransferWizardContentProps) => {
  const wizard = useCpuTransferWizard({
    initialIncomingTeamId: incomingTeamId,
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
    incomingPlayerIds,
    outgoingPlayerIds,
  } = wizard;

  const footer =
    currentStep === 'confirm' ? undefined : (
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
          disabled={
            (currentStep === 'incoming' && incomingPlayerIds.length === 0) ||
            (currentStep === 'outgoing' && outgoingPlayerIds.length === 0)
          }
          className={'flex-1'}
        >
          {'Avançar'}
        </Button>
      </>
    );

  return (
    <WizardShell
      title={'Transferência de mercado'}
      isFirstStep={isFirstStep}
      onBack={goBack}
      stepDots={
        <WizardStepDots
          ariaLabel={'Passos da negociação'}
          steps={CPU_STEPS}
          currentStepId={currentStep}
          isStepDone={isStepDone}
          isStepUnlocked={isStepUnlocked}
          onStepClick={goToStep}
        />
      }
      footer={footer}
    >
      {currentStep === 'incoming' && <IncomingStep wizard={wizard} />}
      {currentStep === 'outgoing' && <OutgoingStep wizard={wizard} />}
      {currentStep === 'confirm' && <ConfirmStep wizard={wizard} />}
    </WizardShell>
  );
};

export const CpuTransferWizard = ({
  seasonId,
  windowClosed,
  trigger,
  handle,
  ...initialValues
}: CpuTransferWizardProps) => (
  <WizardSheet
    handle={handle}
    trigger={
      trigger ??
      (handle ? undefined : (
        <Button disabled={!seasonId || windowClosed}>
          <CpuIcon />
          {'Transferência de mercado'}
        </Button>
      ))
    }
  >
    <CpuTransferWizardContent {...initialValues} />
  </WizardSheet>
);
