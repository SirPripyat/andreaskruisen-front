import { FlagIcon, Loader2Icon } from 'lucide-react';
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
} from '@/components/ui';
import { useFinishTournament } from '@/features/season/tournaments';

type FinishTournamentDialogProps = {
  tournamentId: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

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
            Essa ação não pode ser desfeita. Depois de finalizado, os resultados
            das partidas não poderão mais ser editados.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isPending}>Cancelar</AlertDialogCancel>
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
            Finalizar
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
