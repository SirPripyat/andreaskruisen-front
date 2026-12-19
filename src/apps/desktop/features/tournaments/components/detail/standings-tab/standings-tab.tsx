import { SectionHeading } from '@/components';
import type { TournamentDetail } from '@/features/season/tournaments';
import { useStandingsTab } from '../../../hooks';
import { DetailSideRail } from '../detail-side-rail/detail-side-rail';
import { GroupCard } from './group-card';
import { StandingsEmptyState } from './standings-empty-state';
import { StandingsLegend } from './standings-legend';
import { StandingsSkeleton } from './standings-skeleton';
import { StandingsTable } from './standings-table';

type StandingsTabProps = {
  tournament: TournamentDetail;
  onSeeAllMatches: () => void;
  onSeeAllScorers: () => void;
};

export const StandingsTab = ({
  tournament,
  onSeeAllMatches,
  onSeeAllScorers,
}: StandingsTabProps) => {
  const {
    isPending,
    groups,
    myTeamId,
    title,
    isSingleTable,
    legend,
    getZone,
    getDivider,
  } = useStandingsTab(tournament);

  if (isPending) return <StandingsSkeleton />;

  if (groups.length === 0)
    return <StandingsEmptyState isSingleTable={isSingleTable} />;

  return (
    <div className={'flex flex-wrap items-start gap-6'}>
      <section className={'flex min-w-0 flex-[999_1_640px] flex-col gap-3.5'}>
        <SectionHeading
          title={title}
          count={isSingleTable ? undefined : String(groups.length)}
        >
          <StandingsLegend items={legend} />
        </SectionHeading>

        {isSingleTable &&
          groups.map(([label, standings]) => (
            <div key={label} className={'overflow-hidden rounded-2xl border'}>
              <StandingsTable
                standings={standings}
                myTeamId={myTeamId}
                getZone={getZone}
                getDivider={getDivider}
                variant={'full'}
              />
            </div>
          ))}

        {!isSingleTable && (
          <div
            className={
              'grid grid-cols-[repeat(auto-fill,minmax(min(100%,360px),1fr))] gap-4'
            }
          >
            {groups.map(([label, standings]) => (
              <GroupCard
                key={label}
                label={label}
                standings={standings}
                myTeamId={myTeamId}
                getZone={getZone}
              />
            ))}
          </div>
        )}
      </section>

      <DetailSideRail
        tournament={tournament}
        onSeeAllMatches={onSeeAllMatches}
        onSeeAllScorers={onSeeAllScorers}
      />
    </div>
  );
};
