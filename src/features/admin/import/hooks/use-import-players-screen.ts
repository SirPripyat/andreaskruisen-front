import { useImportFileScreen } from './use-import-file-screen';
import { useImportPlayers } from './use-import-players';
import { usePlayerImportJob } from './use-player-import-job';

export const useImportPlayersScreen = () => {
  const { mutate, isPending } = useImportPlayers();
  const { trackJob, isRunning } = usePlayerImportJob('PLAYERS');

  const form = useImportFileScreen({
    mutate,
    getSuccessMessage: () =>
      'Importação iniciada. Você será avisado quando terminar.',
    onSuccess: (job) => trackJob(job.id),
    errorMessage: 'Não foi possível importar os jogadores.',
  });

  return { ...form, isPending: isPending || isRunning };
};
