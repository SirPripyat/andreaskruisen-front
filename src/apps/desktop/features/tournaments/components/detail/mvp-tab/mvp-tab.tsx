import { Skeleton } from '@/components/ui';
import { useMvpElection } from '@/features/season/mvp-election';
import type { Tournament } from '@/features/season/tournaments';
import { getErrorMessage } from '@/lib';
import { MvpNominationStage } from './mvp-nomination-stage';
import { MvpResultStage } from './mvp-result-stage';
import { MvpVotingStage } from './mvp-voting-stage';

type MvpTabProps = {
  tournament: Tournament;
};

export const MvpTab = ({ tournament }: MvpTabProps) => {
  const { data: election, isPending, error } = useMvpElection(tournament.id);

  if (isPending)
    return (
      <div className={'flex flex-col gap-6'}>
        <Skeleton className={'h-44 w-full rounded-2xl'} />
        <Skeleton className={'h-96 w-full rounded-2xl'} />
      </div>
    );

  if (!election)
    return (
      <p className={'text-destructive text-sm'}>
        {getErrorMessage(
          error,
          'Não foi possível carregar o Craque do Campeonato.',
        )}
      </p>
    );

  if (election.stage === 'NOMINATION')
    return <MvpNominationStage election={election} />;

  if (election.stage === 'VOTING')
    return <MvpVotingStage election={election} />;

  return <MvpResultStage election={election} format={tournament.format} />;
};
