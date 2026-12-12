import {
  WizardSheet,
  WizardShell,
  WizardStepDots,
} from '@/apps/mobile/components';
import { FieldGroup, StatusLine } from '@/components';
import { Button, type SheetHandle } from '@/components/ui';
import {
  CREATE_TOURNAMENT_FORM_ID,
  CreateTournamentStepContent,
  useCreateTournamentDrawer,
} from '@/features/season/tournaments';

type CreateTournamentWizardProps = {
  handle: SheetHandle;
};

const CreateTournamentWizardContent = ({
  handle,
}: CreateTournamentWizardProps) => {
  const wizard = useCreateTournamentDrawer({
    onOpenChange: (nextOpen) => {
      if (!nextOpen) handle.close();
    },
  });
  const {
    onSubmit,
    steps,
    currentStep,
    goToStep,
    goBack,
    isFirstStep,
    furthestStepIndex,
    stepCompletion,
    footStatus,
    submitLabel,
    isSubmitDisabled,
  } = wizard;

  return (
    <WizardShell
      title={'Novo torneio'}
      isFirstStep={isFirstStep}
      onBack={goBack}
      stepDots={
        <WizardStepDots
          ariaLabel={'Passos da criação do torneio'}
          steps={steps}
          currentStepId={currentStep}
          isStepDone={(stepId) => stepCompletion[stepId]}
          isStepUnlocked={(index) => index <= furthestStepIndex}
          onStepClick={goToStep}
        />
      }
      footer={
        <div className={'flex w-full flex-col gap-3'}>
          <StatusLine tone={footStatus.tone} text={footStatus.text} />
          <div className={'flex gap-2'}>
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
              type={'submit'}
              form={CREATE_TOURNAMENT_FORM_ID}
              disabled={isSubmitDisabled}
              className={'flex-1'}
            >
              {submitLabel}
            </Button>
          </div>
        </div>
      }
    >
      <form id={CREATE_TOURNAMENT_FORM_ID} onSubmit={onSubmit}>
        <FieldGroup>
          <CreateTournamentStepContent wizard={wizard} />
        </FieldGroup>
      </form>
    </WizardShell>
  );
};

export const CreateTournamentWizard = ({
  handle,
}: CreateTournamentWizardProps) => (
  <WizardSheet handle={handle}>
    <CreateTournamentWizardContent handle={handle} />
  </WizardSheet>
);
