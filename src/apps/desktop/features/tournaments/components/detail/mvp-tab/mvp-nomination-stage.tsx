import type { MvpElection } from '@/features/season/mvp-election';
import { MvpIndexBoard } from './mvp-index-board';
import { MvpIndexRules } from './mvp-index-rules';
import { MvpNominationPanel } from './mvp-nomination-panel';
import { MvpStageHeader } from './mvp-stage-header';

type MvpNominationStageProps = {
  election: MvpElection;
};

export const MvpNominationStage = ({ election }: MvpNominationStageProps) => (
  <div className={'flex flex-col gap-6'}>
    <MvpStageHeader election={election} stage={'NOMINATION'} />

    <div className={'flex flex-wrap items-start gap-6'}>
      <div className={'flex min-w-0 flex-[999_1_640px] flex-col gap-6'}>
        <MvpIndexBoard candidates={election.candidates} />
        <MvpIndexRules />
      </div>
      <MvpNominationPanel election={election} />
    </div>
  </div>
);
