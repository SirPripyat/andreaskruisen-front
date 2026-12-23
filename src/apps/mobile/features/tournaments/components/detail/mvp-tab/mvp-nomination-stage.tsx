import {
  getMvpIndexNominees,
  type MvpElection,
} from '@/features/season/mvp-election';
import { MvpCoachSlotCard } from './mvp-coach-slot-card';
import { MvpIndexList } from './mvp-index-list';
import { MvpStageStatus } from './mvp-stage-status';

type MvpNominationStageProps = {
  election: MvpElection;
};

export const MvpNominationStage = ({ election }: MvpNominationStageProps) => (
  <div className={'flex flex-col gap-4'}>
    <MvpStageStatus election={election} progressLabel={'técnicos indicaram'} />
    <MvpIndexList candidates={election.candidates} />
    <MvpCoachSlotCard
      election={election}
      slot={getMvpIndexNominees(election.candidates).length + 1}
    />
  </div>
);
