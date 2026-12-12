import { useMutation } from '@tanstack/react-query';
import { importPlayers } from '../../players/api';

export const useImportPlayers = () =>
  useMutation({ mutationFn: importPlayers });
