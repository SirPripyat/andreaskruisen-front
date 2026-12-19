import { CheckIcon, Loader2Icon, TriangleAlertIcon } from 'lucide-react';
import { useId, useState } from 'react';
import { toast } from 'sonner';
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  Button,
  Input,
} from '@/components/ui';
import type { Tournament } from '@/features/season/tournaments';
import {
  getTournamentStatus,
  useDeleteTournament,
} from '@/features/season/tournaments';
import { cn } from '@/lib';
import { DeleteTournamentSummary } from './delete-tournament-summary';

type DeleteTournamentDialogProps = {
  tournament: Tournament;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onDeleted?: () => void;
};

const normalize = (value: string) => value.trim().toLocaleLowerCase('pt-BR');

// Exclusão sem volta: mostra o que será perdido e só libera o botão depois
// que o nome do torneio é digitado. Fica aberto (travado) enquanto exclui.
export const DeleteTournamentDialog = ({
  tournament,
  open,
  onOpenChange,
  onDeleted,
}: DeleteTournamentDialogProps) => {
  const inputId = useId();
  const [typedName, setTypedName] = useState('');
  const { mutate, isPending } = useDeleteTournament();

  const nameMatches = normalize(typedName) === normalize(tournament.name);
  const hasStarted = getTournamentStatus(tournament) !== 'pending';

  const handleOpenChange = (next: boolean) => {
    if (!next && isPending) return;
    if (!next) setTypedName('');
    onOpenChange(next);
  };

  const handleConfirm = () =>
    mutate(tournament.id, {
      onSuccess: () => {
        toast.success(`Torneio "${tournament.name}" excluído.`);
        handleOpenChange(false);
        onDeleted?.();
      },
    });

  return (
    <AlertDialog open={open} onOpenChange={handleOpenChange}>
      <AlertDialogContent
        className={
          'flex max-w-100 flex-col gap-5 rounded-[18px] border-border-strong p-6 shadow-[0_24px_60px_rgb(0_0_0/0.6)]'
        }
      >
        <div className={'flex flex-col gap-3.5'}>
          <span
            className={
              'grid size-11 place-items-center rounded-xl bg-critical-surface text-critical'
            }
          >
            <TriangleAlertIcon className={'size-5'} />
          </span>
          <div className={'flex flex-col gap-1.5'}>
            <AlertDialogTitle className={'font-semibold text-xl'}>
              {'Excluir torneio?'}
            </AlertDialogTitle>
            <AlertDialogDescription className={'leading-[21px]'}>
              {hasStarted
                ? 'Os resultados já registrados serão apagados de vez. Não dá para desfazer.'
                : 'Nenhuma partida foi disputada ainda, mas a tabela e as inscrições serão apagadas. Não dá para desfazer.'}
            </AlertDialogDescription>
          </div>
        </div>

        <DeleteTournamentSummary
          tournament={tournament}
          className={cn(isPending && 'opacity-60')}
        />

        <div className={'flex flex-col gap-2'}>
          <label
            htmlFor={inputId}
            className={'text-muted-foreground text-[13px]'}
          >
            {'Digite '}
            <strong className={'font-semibold text-foreground'}>
              {tournament.name}
            </strong>
            {' para confirmar'}
          </label>
          <div className={'relative'}>
            <Input
              id={inputId}
              value={typedName}
              onChange={(event) => setTypedName(event.target.value)}
              placeholder={tournament.name}
              autoComplete={'off'}
              disabled={isPending}
              className={cn(
                'h-10.5 rounded-[10px] bg-surface px-3.5 pr-10 md:text-sm',
                nameMatches && 'border-success focus-visible:border-success',
              )}
            />
            {nameMatches && (
              <CheckIcon
                aria-hidden={true}
                className={
                  'absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-success'
                }
              />
            )}
          </div>
        </div>

        <div className={'grid grid-cols-2 gap-2.5'}>
          <AlertDialogCancel disabled={isPending} className={'h-10.5'}>
            {'Cancelar'}
          </AlertDialogCancel>
          <Button
            type={'button'}
            disabled={!nameMatches || isPending}
            onClick={handleConfirm}
            className={
              'h-10.5 font-semibold text-accent-foreground disabled:bg-border-strong disabled:text-muted-foreground disabled:opacity-100'
            }
          >
            {isPending && <Loader2Icon className={'animate-spin'} />}
            {isPending ? 'Excluindo…' : 'Excluir torneio'}
          </Button>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
};
