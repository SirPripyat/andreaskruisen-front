import { ArrowRightIcon, CheckIcon, PlusIcon, XIcon } from 'lucide-react';
import {
  Button,
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  type SheetHandle,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components';
import { useSelectedSeason } from '@/features/admin/seasons';
import {
  CREATE_TOURNAMENT_FORM_ID,
  useCreateTournamentForm,
} from '@/shared/features/tournaments';
import { getDrawerFootStatus } from '../../../utils';
import { DrawerFootStatus } from './drawer-foot-status';
import { DrawerSidebar } from './drawer-sidebar';
import { DrawerStepContent } from './drawer-step-content';
import { DrawerStepsNav } from './drawer-steps-nav';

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
  const wizard = useCreateTournamentForm({ layout: 'drawer' });
  const { selectedSeason } = useSelectedSeason();
  const {
    open,
    onOpenChange,
    onSubmit,
    goBack,
    isFirstStep,
    isLastStep,
    submitLabel,
    isSubmitDisabled,
  } = wizard;
  const footStatus = getDrawerFootStatus(wizard);

  return (
    <Sheet open={open} onOpenChange={onOpenChange} handle={handle}>
      <SheetTrigger
        render={
          <Button disabled={!seasonId} className={triggerClassName}>
            <PlusIcon />
            {'Criar torneio'}
          </Button>
        }
      />
      <SheetContent
        showCloseButton={false}
        className={
          'gap-0 bg-surface data-[side=right]:sm:w-full data-[side=right]:sm:max-w-280'
        }
      >
        <SheetHeader
          className={'flex-row items-start justify-between gap-6 px-10 pt-8'}
        >
          <div className={'flex flex-col gap-2.5'}>
            <span
              className={
                'font-mono font-semibold text-[11px] text-muted-foreground uppercase tracking-[0.12em]'
              }
            >
              {selectedSeason
                ? `${selectedSeason.name} · Criar torneio`
                : 'Criar torneio'}
            </span>
            <SheetTitle
              className={
                'font-black font-display text-5xl uppercase leading-[0.95]'
              }
            >
              {'Novo torneio'}
            </SheetTitle>
          </div>
          <SheetClose
            render={
              <Button
                variant={'ghost'}
                size={'icon-lg'}
                aria-label={'Fechar'}
                className={'text-muted-foreground'}
              />
            }
          >
            <XIcon className={'size-5'} />
          </SheetClose>
        </SheetHeader>

        <DrawerStepsNav wizard={wizard} />

        <form
          id={CREATE_TOURNAMENT_FORM_ID}
          onSubmit={onSubmit}
          className={
            'grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)_20rem] items-start gap-10 overflow-y-auto px-10 py-7'
          }
        >
          <div className={'min-w-0'}>
            <DrawerStepContent wizard={wizard} />
          </div>
          <DrawerSidebar wizard={wizard} />
        </form>

        <SheetFooter
          className={
            'mt-0 flex-row items-center justify-between gap-4 border-t px-10 py-4'
          }
        >
          <DrawerFootStatus tone={footStatus.tone} text={footStatus.text} />

          <div className={'flex shrink-0 items-center gap-2'}>
            {!isFirstStep && (
              <Button type={'button'} variant={'outline'} onClick={goBack}>
                {'Voltar'}
              </Button>
            )}
            <Button
              type={'submit'}
              form={CREATE_TOURNAMENT_FORM_ID}
              disabled={isSubmitDisabled}
            >
              {isLastStep && <CheckIcon />}
              {isLastStep ? submitLabel : 'Continuar'}
              {!isLastStep && <ArrowRightIcon />}
            </Button>
          </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};
