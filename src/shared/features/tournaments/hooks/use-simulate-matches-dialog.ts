import { useState } from 'react';
import { toast } from 'sonner';
import { useSimulateMatchesBulk } from '@/features/season/tournaments';

const pluralMatches = (count: number) =>
  count > 1 ? 'partidas simuladas' : 'partida simulada';

const getSuccessMessage = (simulated: number, skipped: number) => {
  if (skipped === 0)
    return `${simulated} ${pluralMatches(simulated)} com sucesso.`;

  return `${simulated} ${pluralMatches(simulated)}. ${skipped} já ${skipped > 1 ? 'tinham' : 'tinha'} placar e ${skipped > 1 ? 'foram ignoradas' : 'foi ignorada'}.`;
};

// Confirmação + envio da simulação em lote, compartilhado pelas abas
// Mata-mata e Jogos do detalhe (mobile e desktop).
export const useSimulateMatchesDialog = (tournamentId: string) => {
  const [dialogIds, setDialogIds] = useState<string[] | null>(null);
  const { mutate, isPending } = useSimulateMatchesBulk(tournamentId);

  const openDialog = (matchIds: string[]) => {
    if (matchIds.length === 0) return;
    setDialogIds(matchIds);
  };

  const handleOpenChange = (open: boolean) => {
    if (!open) setDialogIds(null);
  };

  const confirm = () => {
    if (!dialogIds) return;

    mutate(dialogIds, {
      onSuccess: ({ simulatedMatchIds, skipped }) => {
        setDialogIds(null);
        toast.success(
          getSuccessMessage(simulatedMatchIds.length, skipped.length),
        );
      },
    });
  };

  return {
    dialogIds: dialogIds ?? [],
    isOpen: !!dialogIds,
    isPending,
    openDialog,
    handleOpenChange,
    confirm,
  };
};
