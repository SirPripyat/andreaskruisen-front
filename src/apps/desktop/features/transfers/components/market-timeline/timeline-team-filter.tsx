import { FilterChips, TeamCrest } from '@/components';
import { ALL_TEAMS } from '../../hooks';

type TimelineTeamFilterProps = {
  teams: { id: string; name: string; crestUrl: string }[];
  value: string;
  onChange: (teamId: string) => void;
};

export const TimelineTeamFilter = ({
  teams,
  value,
  onChange,
}: TimelineTeamFilterProps) => (
  <FilterChips
    wrap={true}
    value={value}
    onChange={onChange}
    ariaLabel={'Filtrar transferências por time'}
    options={[
      { value: ALL_TEAMS, label: 'Todos os times' },
      ...teams.map((team) => ({
        value: team.id,
        label: (
          <>
            <TeamCrest crestUrl={team.crestUrl} name={''} size={'xs'} />
            {team.name}
          </>
        ),
      })),
    ]}
  />
);
