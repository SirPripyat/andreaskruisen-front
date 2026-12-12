import { api } from '@/lib';
import type { ImportJob } from '../types';

export type ImportPlayersPayload = {
  file: File;
  capturedAt?: string;
};

export const importPlayers = ({ file, capturedAt }: ImportPlayersPayload) => {
  const formData = new FormData();
  formData.append('file', file);
  if (capturedAt) formData.append('capturedAt', capturedAt);

  return api
    .post<ImportJob>('/import/players', formData)
    .then((res) => res.data);
};
