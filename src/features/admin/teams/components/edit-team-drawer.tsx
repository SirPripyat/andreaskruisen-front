import {
  Button,
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  Input,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  TeamCrest,
} from '@/components';
import { useEditTeamDrawer } from '../hooks';

type EditTeamCrestDrawerProps = {
  id: string;
  open: boolean;
  toggleOpen: () => void;
};

export const EditTeamCrestDrawer = ({
  id,
  open,
  toggleOpen,
}: EditTeamCrestDrawerProps) => {
  const {
    team,
    handleSubmit,
    onSubmit,
    crestUrl,
    errors,
    isPending,
    register,
  } = useEditTeamDrawer({
    id: id,
    open,
    toggleDrawer: toggleOpen,
  });

  return (
    <Sheet open={open} onOpenChange={toggleOpen}>
      <SheetContent className={'data-[side=right]:sm:max-w-md'}>
        <SheetHeader>
          <SheetTitle>Editar escudo</SheetTitle>
          <SheetDescription>{team?.name}</SheetDescription>
        </SheetHeader>

        <form
          id={'edit-team-crest-form'}
          onSubmit={handleSubmit(onSubmit)}
          className={'flex flex-1 flex-col gap-4 overflow-y-auto px-4'}
        >
          <div className={'flex items-center justify-center py-2'}>
            <TeamCrest
              size={'2xl'}
              crestUrl={crestUrl || team?.crestUrl}
              name={team?.name}
            />
          </div>

          <FieldGroup>
            <Field data-invalid={!!errors.crestUrl}>
              <FieldLabel htmlFor={'edit-team-crest-url'}>
                URL do escudo
              </FieldLabel>
              <Input
                id={'edit-team-crest-url'}
                type={'url'}
                placeholder={'https://...'}
                aria-invalid={!!errors.crestUrl}
                {...register('crestUrl')}
              />
              <FieldError
                errors={errors.crestUrl ? [errors.crestUrl] : undefined}
              />
            </Field>
          </FieldGroup>
        </form>

        <SheetFooter className={'items-end'}>
          <Button
            type={'submit'}
            form={'edit-team-crest-form'}
            className={'w-fit'}
            disabled={isPending}
          >
            {isPending ? 'Salvando...' : 'Salvar alterações'}
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};
