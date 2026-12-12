import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { pluralize, queryKeys } from '@/lib';
import { getImportJob, listImportJobs } from '../../players/api';
import type { ImportJob, ImportJobType } from '../../players/types';

const POLL_INTERVAL_MS = 3000;

const buildSuccessMessage = ({ summary }: ImportJob) => {
  if (!summary) return 'Importação concluída.';

  const { processed, ratingsInserted, failed } = summary;
  const message = `${processed} ${pluralize(processed, 'jogador processado', 'jogadores processados')}, ${ratingsInserted} ${pluralize(ratingsInserted, 'nova avaliação registrada', 'novas avaliações registradas')}.`;
  if (failed.length === 0) return message;

  return `${message} ${failed.length} ${pluralize(failed.length, 'jogador falhou', 'jogadores falharam')}.`;
};

export const usePlayerImportJob = (type: ImportJobType) => {
  const queryClient = useQueryClient();
  const [jobId, setJobId] = useState<string>();

  const { data: recentJobs } = useQuery({
    queryKey: queryKeys.importJobs.all,
    queryFn: listImportJobs,
  });

  useEffect(() => {
    const running = recentJobs?.find(
      (job) => job.type === type && job.status === 'RUNNING',
    );
    if (running) setJobId(running.id);
  }, [recentJobs, type]);

  const { data: job } = useQuery({
    queryKey: queryKeys.importJobs.detail(jobId),
    queryFn: () => getImportJob(jobId as string),
    enabled: !!jobId,
    refetchInterval: (query) =>
      query.state.data?.status === 'COMPLETED' ||
      query.state.data?.status === 'FAILED'
        ? false
        : POLL_INTERVAL_MS,
  });

  useEffect(() => {
    if (!job || job.status === 'RUNNING') return;

    if (job.status === 'COMPLETED') {
      toast.success(buildSuccessMessage(job));
      queryClient.invalidateQueries({ queryKey: queryKeys.players.all });
    } else {
      toast.error(
        `Não foi possível importar os jogadores${job.error ? `: ${job.error}` : '.'}`,
      );
    }

    setJobId(undefined);
    queryClient.invalidateQueries({ queryKey: queryKeys.importJobs.all });
  }, [job, queryClient]);

  return { trackJob: setJobId, isRunning: !!jobId };
};
