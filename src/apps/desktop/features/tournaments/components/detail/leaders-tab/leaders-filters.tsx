import { SearchIcon } from 'lucide-react';
import { Input, SelectOptions, toSelectOptions } from '@/components/ui';
import type { TeamSummary } from '@/features/season/tournaments';
import { cn } from '@/lib';
import { ALL_TEAMS } from '@/shared/features/tournaments';
import { LEADERS_FIELD_CLASS } from '../../../constants';

type LeadersFiltersProps = {
  search: string;
  setSearch: (value: string) => void;
  teamFilter: string;
  setTeamFilter: (value: string) => void;
  teams: TeamSummary[];
  visibleCount: number;
  totalCount: number;
};

export const LeadersFilters = ({
  search,
  setSearch,
  teamFilter,
  setTeamFilter,
  teams,
  visibleCount,
  totalCount,
}: LeadersFiltersProps) => (
  <div className={'flex flex-wrap items-center gap-3'}>
    <div className={'relative max-w-105 flex-[1_1_320px]'}>
      <SearchIcon
        className={
          'pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground'
        }
      />
      <Input
        type={'search'}
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder={'Buscar jogador ou time'}
        aria-label={'Buscar jogador ou time'}
        className={cn(LEADERS_FIELD_CLASS, 'pl-9')}
      />
    </div>

    <SelectOptions
      value={teamFilter}
      onValueChange={setTeamFilter}
      options={toSelectOptions(
        { value: ALL_TEAMS, label: 'Todos os times' },
        teams,
        (team) => ({ value: team.id, label: team.name }),
      )}
      triggerClassName={cn(LEADERS_FIELD_CLASS, 'w-52 shrink-0')}
    />

    <span className={'ml-auto font-mono text-muted-foreground text-xs'}>
      {`${visibleCount} de ${totalCount} jogadores`}
    </span>
  </div>
);
