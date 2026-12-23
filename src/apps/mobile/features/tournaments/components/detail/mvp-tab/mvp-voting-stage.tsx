import {
  getMvpNominees,
  type MvpElection,
} from '@/features/season/mvp-election';
import { useMvpBallotDraft } from '@/shared/features/mvp-election';
import { MvpBallotBox } from './mvp-ballot-box';
import { MvpStageStatus } from './mvp-stage-status';
import { MvpVotingRow } from './mvp-voting-row';

type MvpVotingStageProps = {
  election: MvpElection;
};

export const MvpVotingStage = ({ election }: MvpVotingStageProps) => {
  const draft = useMvpBallotDraft(election);
  const nominees = getMvpNominees(election.candidates);

  return (
    <div className={'flex flex-col gap-3'}>
      <MvpStageStatus election={election} progressLabel={'técnicos votaram'} />
      <p className={'text-[13px] text-muted-foreground'}>
        {election.me.isCoach
          ? 'Toque em 3 indicados, em ordem. 1º 5 pts · 2º 3 · 3º 1.'
          : 'Só os técnicos do torneio votam. Os votos ficam públicos no fim.'}
      </p>
      <ul className={'flex flex-col gap-2'}>
        {nominees.map((nominee) => (
          <MvpVotingRow
            key={nominee.id}
            candidate={nominee}
            rank={draft.rankOf(nominee.id)}
            isOwn={draft.isOwn(nominee)}
            isLocked={draft.isLocked}
            onToggle={draft.toggle}
          />
        ))}
      </ul>
      {election.me.isCoach && (
        <MvpBallotBox nominees={nominees} draft={draft} />
      )}
    </div>
  );
};
