import { useImportFcmPlayers } from './use-import-fcm-players';
import { useImportFileScreen } from './use-import-file-screen';
import { usePlayerImportJob } from './use-player-import-job';

export const useImportFcmPlayersScreen = () => {
  const { mutate, isPending } = useImportFcmPlayers();
  const { trackJob, isRunning } = usePlayerImportJob('FCM_PLAYERS');

  const form = useImportFileScreen({
    mutate,
    getSuccessMessage: () =>
      'Importação iniciada. Você será avisado quando terminar.',
    onSuccess: (job) => trackJob(job.id),
    errorMessage: 'Não foi possível importar os jogadores.',
  });

  return { ...form, isPending: isPending || isRunning };
};
