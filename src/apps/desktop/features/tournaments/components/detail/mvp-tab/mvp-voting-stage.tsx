import { SectionHeading } from '@/components';
import {
  getMvpNominees,
  type MvpElection,
} from '@/features/season/mvp-election';
import { useMvpBallotDraft } from '@/shared/features/mvp-election';
import { MvpBallotPanel } from './mvp-ballot-panel';
import { MvpNomineeCard } from './mvp-nominee-card';
import { MvpStageHeader } from './mvp-stage-header';

type MvpVotingStageProps = {
  election: MvpElection;
};

export const MvpVotingStage = ({ election }: MvpVotingStageProps) => {
  const draft = useMvpBallotDraft(election);
  const nominees = getMvpNominees(election.candidates);
  const indexCount = nominees.filter(
    (nominee) => nominee.nomineeSource === 'INDEX',
  ).length;

  return (
    <div className={'flex flex-col gap-6'}>
      <MvpStageHeader election={election} stage={'VOTING'} />

      <div className={'flex flex-wrap items-start gap-6'}>
        <section className={'flex min-w-0 flex-[999_1_640px] flex-col gap-4'}>
          <SectionHeading title={'Indicados'} as={'h3'}>
            <span className={'text-[13px] text-muted-foreground'}>
              {`${indexCount} pelo índice do torneio${nominees.length > indexCount ? ' · 1 pelos técnicos' : ''}`}
            </span>
          </SectionHeading>
          <div
            className={
              'grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-4'
            }
          >
            {nominees.map((nominee) => (
              <MvpNomineeCard
                key={nominee.id}
                candidate={nominee}
                rank={draft.rankOf(nominee.id)}
                isOwn={draft.isOwn(nominee)}
                isLocked={draft.isLocked}
                onToggle={draft.toggle}
              />
            ))}
          </div>
        </section>

        <MvpBallotPanel election={election} nominees={nominees} draft={draft} />
      </div>
    </div>
  );
};
