import { ClockIcon, TrophyIcon } from 'lucide-react';
import { StatusBadge } from '@/components';
import {
  getMvpPendingLabel,
  getMvpStageProgress,
  type MvpElection,
} from '@/features/season/mvp-election';
import { MvpCoachAvatars } from '@/shared/features/mvp-election';
import { MvpStageSteps } from './mvp-stage-steps';

const STAGE_COPY = {
  NOMINATION: {
    title: 'Indicação',
    description:
      'Cinco vagas saem do índice do torneio. A sexta é dos técnicos: cada um indica um jogador de fora do top 5.',
    progress: 'técnicos indicaram',
  },
  VOTING: {
    title: 'Monte seu pódio',
    description:
      'Escolha três indicados em ordem. 1º vale 5 pontos, 2º vale 3 e 3º vale 1.',
    progress: 'técnicos votaram',
  },
} as const;

type MvpStageHeaderProps = {
  election: MvpElection;
  stage: keyof typeof STAGE_COPY;
};

export const MvpStageHeader = ({ election, stage }: MvpStageHeaderProps) => {
  const copy = STAGE_COPY[stage];
  const progress = getMvpStageProgress(election);
  const pendingLabel = getMvpPendingLabel(progress);

  return (
    <section
      className={
        'flex flex-wrap items-center justify-between gap-8 rounded-2xl border bg-surface px-8 py-7'
      }
    >
      <div className={'flex min-w-0 flex-[1_1_420px] flex-col gap-2.5'}>
        <span
          className={
            'flex items-center gap-2 font-semibold text-value text-xs uppercase tracking-[0.08em]'
          }
        >
          <TrophyIcon aria-hidden={true} className={'size-4'} />
          {'Craque do Campeonato'}
        </span>
        <h2
          className={
            'font-display font-extrabold text-[34px] uppercase leading-none'
          }
        >
          {copy.title}
        </h2>
        <p className={'max-w-[540px] text-muted-foreground leading-relaxed'}>
          {copy.description}
        </p>
      </div>

      <div className={'flex flex-[0_1_420px] flex-col gap-3.5'}>
        <MvpStageSteps stage={election.stage} />
        <div className={'flex flex-wrap items-center gap-4'}>
          <MvpCoachAvatars election={election} />
          <span className={'text-[13px] text-muted-foreground'}>
            <strong className={'font-mono text-foreground'}>
              {`${progress.done}/${progress.total}`}
            </strong>{' '}
            {copy.progress}
          </span>
          {pendingLabel && (
            <StatusBadge tone={'warning'}>
              <ClockIcon aria-hidden={true} className={'size-3.5'} />
              {pendingLabel}
            </StatusBadge>
          )}
        </div>
      </div>
    </section>
  );
};
