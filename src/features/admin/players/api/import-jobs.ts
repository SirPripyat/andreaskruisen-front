import { api } from '@/lib';
import type { ImportJob } from '../types';

export const getImportJob = (id: string) =>
  api.get<ImportJob>(`/import/jobs/${id}`).then((res) => res.data);

export const listImportJobs = () =>
  api.get<ImportJob[]>('/import/jobs').then((res) => res.data);
