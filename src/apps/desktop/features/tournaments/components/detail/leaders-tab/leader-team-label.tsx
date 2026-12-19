import { TeamCrest } from '@/components';
import type { GoalLeader } from '@/features/season/tournaments';

type LeaderTeamLabelProps = {
  leader: GoalLeader;
  isMine: boolean;
};

export const LeaderTeamLabel = ({ leader, isMine }: LeaderTeamLabelProps) => (
  <span className={'inline-flex min-w-0 items-center gap-2'}>
    <TeamCrest size={'sm'} crestUrl={leader.team.crestUrl} />
    <span className={'truncate'}>{leader.team.name}</span>
    {isMine && <span className={'font-semibold text-accent'}>{'· Você'}</span>}
  </span>
);
