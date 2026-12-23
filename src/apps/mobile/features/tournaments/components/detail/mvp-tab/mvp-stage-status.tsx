import { ClockIcon } from 'lucide-react';
import { StatusBadge } from '@/components';
import {
  getMvpPendingLabel,
  getMvpStageProgress,
  type MvpElection,
} from '@/features/season/mvp-election';

type MvpStageStatusProps = {
  election: MvpElection;
  progressLabel: string;
};

export const MvpStageStatus = ({
  election,
  progressLabel,
}: MvpStageStatusProps) => {
  const progress = getMvpStageProgress(election);
  const pendingLabel = getMvpPendingLabel(progress);

  return (
    <div className={'flex items-center justify-between gap-2'}>
      {pendingLabel ? (
        <StatusBadge tone={'warning'}>
          <ClockIcon aria-hidden={true} className={'size-3.5'} />
          {pendingLabel}
        </StatusBadge>
      ) : (
        <span />
      )}
      <span className={'text-muted-foreground text-xs'}>
        <strong className={'font-mono text-foreground'}>
          {`${progress.done}/${progress.total}`}
        </strong>{' '}
        {progressLabel}
      </span>
    </div>
  );
};
