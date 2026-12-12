import { FlagIcon, Loader2Icon } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  Button,
} from '@/components/ui';
import { useFinishTournament } from '../hooks';

type FinishTournamentDialogProps = {
  tournamentId: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

// Confirmação controlada por open/onOpenChange — usada pelo botão do desktop
// e pelo sheet de ações do mobile.
export const FinishTournamentDialog = ({
  tournamentId,
  open,
  onOpenChange,
}: FinishTournamentDialogProps) => {
  const { mutate, isPending } = useFinishTournament(tournamentId);

  const handleConfirm = () =>
    mutate(undefined, {
      onSuccess: () => {
        toast.success('Torneio finalizado.');
        onOpenChange(false);
      },
    });

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{'Finalizar torneio?'}</AlertDialogTitle>
          <AlertDialogDescription>
            {
              'Essa ação não pode ser desfeita. Depois de finalizado, os resultados das partidas não poderão mais ser editados.'
            }
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isPending}>
            {'Cancelar'}
          </AlertDialogCancel>
          <AlertDialogAction
            variant={'default'}
            disabled={isPending}
            onClick={handleConfirm}
          >
            {isPending ? (
              <Loader2Icon className={'animate-spin'} />
            ) : (
              <FlagIcon />
            )}
            {'Finalizar'}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

type FinishTournamentButtonProps = {
  tournamentId: string;
  disabled?: boolean;
  className?: string;
};

export const FinishTournamentButton = ({
  tournamentId,
  disabled,
  className,
}: FinishTournamentButtonProps) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        type={'button'}
        variant={'outline'}
        size={'sm'}
        disabled={disabled}
        className={className}
        onClick={() => setOpen(true)}
      >
        <FlagIcon />
        {'Finalizar torneio'}
      </Button>
      <FinishTournamentDialog
        tournamentId={tournamentId}
        open={open}
        onOpenChange={setOpen}
      />
    </>
  );
};
