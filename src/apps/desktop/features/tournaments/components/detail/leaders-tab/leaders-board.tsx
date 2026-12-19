import { XIcon } from 'lucide-react';
import { SectionHeading } from '@/components';
import { Button, Skeleton } from '@/components/ui';
import { useMe } from '@/features/auth';
import type { GoalLeader } from '@/features/season/tournaments';
import { ALL_TEAMS, useGoalLeadersList } from '@/shared/features/tournaments';
import { LEADER_KIND_CONFIG, type LeaderKind } from '../../../constants';
import { LeaderBand } from './leader-band';
import { LeadersFilters } from './leaders-filters';
import { LeadersTable } from './leaders-table';

type LeadersBoardProps = {
  leaders: GoalLeader[];
  isPending: boolean;
  kind: LeaderKind;
};

export const LeadersBoard = ({
  leaders,
  isPending,
  kind,
}: LeadersBoardProps) => {
  const { data: me } = useMe();
  const config = LEADER_KIND_CONFIG[kind];
  const {
    search,
    setSearch,
    teamFilter,
    setTeamFilter,
    teams,
    filteredLeaders,
  } = useGoalLeadersList(leaders);

  if (isPending)
    return (
      <div className={'flex flex-col gap-4'}>
        <Skeleton className={'h-44 w-full rounded-2xl'} />
        <Skeleton className={'h-10 w-96 rounded-[10px]'} />
        <Skeleton className={'h-80 w-full rounded-2xl'} />
      </div>
    );

  if (leaders.length === 0)
    return (
      <p
        className={
          'rounded-2xl border border-border-strong border-dashed p-7 text-center text-muted-foreground text-sm'
        }
      >
        {config.empty}
      </p>
    );

  const hasFilters = !!search || teamFilter !== ALL_TEAMS;

  const clearFilters = () => {
    setSearch('');
    setTeamFilter(ALL_TEAMS);
  };

  return (
    <div className={'flex flex-col gap-6'}>
      <LeaderBand leaders={leaders} kind={kind} myTeamId={me?.teamId} />

      <LeadersFilters
        search={search}
        setSearch={setSearch}
        teamFilter={teamFilter}
        setTeamFilter={setTeamFilter}
        teams={teams}
        visibleCount={filteredLeaders.length}
        totalCount={leaders.length}
      />

      <section className={'flex flex-col gap-3.5'}>
        <SectionHeading title={config.title} />

        {filteredLeaders.length === 0 ? (
          <div
            className={
              'flex flex-col items-center gap-2 rounded-2xl border border-border-strong border-dashed p-8 text-center'
            }
          >
            <span className={'font-semibold'}>
              {'Nenhum jogador encontrado para esse filtro.'}
            </span>
            {hasFilters && (
              <Button
                variant={'unstyled'}
                type={'button'}
                onClick={clearFilters}
                className={
                  'inline-flex h-9 items-center gap-1.5 rounded-[10px] border px-3 font-semibold text-[13px] hover:bg-muted'
                }
              >
                <XIcon className={'size-3.5'} />
                {'Limpar filtros'}
              </Button>
            )}
          </div>
        ) : (
          <LeadersTable
            leaders={leaders}
            visibleLeaders={filteredLeaders}
            unit={config.unit}
            myTeamId={me?.teamId}
          />
        )}
      </section>
    </div>
  );
};
