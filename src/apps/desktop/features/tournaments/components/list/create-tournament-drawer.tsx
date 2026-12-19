import { PlusIcon } from 'lucide-react';
import {
  Button,
  FieldGroup,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  type SheetHandle,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  StatusLine,
  Stepper,
} from '@/components';
import {
  CREATE_TOURNAMENT_FORM_ID,
  CreateTournamentStepContent,
  useCreateTournamentForm,
} from '@/shared/features/tournaments';

type CreateTournamentDrawerProps = {
  seasonId?: string;
  triggerClassName?: string;
  // Permite abrir o drawer de fora (ex.: ação fixa do header desktop).
  handle?: SheetHandle;
};

export const CreateTournamentDrawer = ({
  seasonId,
  triggerClassName,
  handle,
}: CreateTournamentDrawerProps) => {
  const wizard = useCreateTournamentForm();
  const {
    open,
    onOpenChange,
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
    <Sheet open={open} onOpenChange={onOpenChange} handle={handle}>
      <SheetTrigger
        render={
          <Button disabled={!seasonId} className={triggerClassName}>
            <PlusIcon />
            Criar torneio
          </Button>
        }
      />
      <SheetContent className={'data-[side=right]:sm:max-w-3xl'}>
        <SheetHeader className={'gap-2'}>
          <SheetTitle className={'font-display text-2xl'}>
            Novo torneio
          </SheetTitle>
          <SheetDescription>
            O torneio fica vinculado à temporada selecionada no momento.
          </SheetDescription>

          <Stepper
            className={'mt-1'}
            steps={steps}
            currentStepId={currentStep}
            isStepDone={(stepId) => stepCompletion[stepId]}
            isStepUnlocked={(index) => index <= furthestStepIndex}
            onStepClick={goToStep}
          />
        </SheetHeader>

        <form
          id={CREATE_TOURNAMENT_FORM_ID}
          onSubmit={onSubmit}
          className={'flex-1 overflow-y-auto px-4'}
        >
          <FieldGroup>
            <CreateTournamentStepContent wizard={wizard} />
          </FieldGroup>
        </form>

        <SheetFooter className={'flex-row items-center justify-between gap-3'}>
          <StatusLine tone={footStatus.tone} text={footStatus.text} />

          <div className={'flex shrink-0 items-center gap-2'}>
            {!isFirstStep && (
              <Button type={'button'} variant={'outline'} onClick={goBack}>
                Voltar
              </Button>
            )}

            <Button
              type={'submit'}
              form={CREATE_TOURNAMENT_FORM_ID}
              className={'w-fit'}
              disabled={isSubmitDisabled}
            >
              {submitLabel}
            </Button>
          </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};
