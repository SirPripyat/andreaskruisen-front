import { TeamCrest } from '@/components';

type TeamOptionTeam = { id: string; name: string; crestUrl: string };

export const TeamOption = ({ team }: { team: TeamOptionTeam }) => {
  return (
    <span className={'flex min-w-0 items-center gap-2'}>
      <TeamCrest size={'xs'} crestUrl={team.crestUrl} />
      <span className={'truncate'}>{team.name}</span>
    </span>
  );
};
