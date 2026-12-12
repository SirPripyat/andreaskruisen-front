import { useMutation } from '@tanstack/react-query';
import { importFcmPlayers } from '../../players/api';

export const useImportFcmPlayers = () =>
  useMutation({ mutationFn: importFcmPlayers });
