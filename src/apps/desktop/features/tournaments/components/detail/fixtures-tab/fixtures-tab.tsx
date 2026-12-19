import { DicesIcon } from 'lucide-react';
import { Button, FilterChips, SectionHeading } from '@/components';
import {
  getPlayedCountLabel,
  isMatchPlayed,
  type Tournament,
} from '@/features/season/tournaments';
import {
  SimulateMatchesDialog,
  useFixturesTab,
} from '@/shared/features/tournaments';
import { useMatchBulkSelection } from '../../../hooks';
import { BulkSimulatePill } from './bulk-simulate-pill';
import { FixturesEmptyState } from './fixtures-empty-state';
import { FixturesMatches } from './fixtures-matches';
import { FixturesSkeleton } from './fixtures-skeleton';
import { FixturesStopChips } from './fixtures-stop-chips';

type FixturesTabProps = {
  tournament: Tournament;
  onRegisterGoals: (matchId: string) => void;
};

export const FixturesTab = ({
  tournament,
  onRegisterGoals,
}: FixturesTabProps) => {
  const {
    isPending,
    myTeamId,
    stops,
    allMatches,
    activeStop,
    setActiveStopKey,
    filter,
    setFilter,
    filterOptions,
    visibleMatches,
    pendingIds,
    simulate,
  } = useFixturesTab(tournament);
  const { selectedIds, toggle, clear } = useMatchBulkSelection();

  if (isPending) return <FixturesSkeleton />;
  if (!activeStop) return <FixturesEmptyState />;

  const isFinished = !!tournament.finishedAt;
  const isGroupedByLabel =
    activeStop.isGroup && tournament.format === 'GROUP_STAGE_KNOCKOUT';

  const openBulkSimulate = () => {
    simulate.openDialog([...selectedIds]);
    clear();
  };

  return (
    <div className={'flex flex-col gap-5'}>
      <div className={'flex flex-col gap-2.5'}>
        {stops.length > 1 && (
          <FixturesStopChips
            stops={stops}
            activeKey={activeStop.key}
            onChange={setActiveStopKey}
          />
        )}

        <div className={'flex items-center justify-between gap-2'}>
          <FilterChips
            ariaLabel={'Filtrar jogos'}
            value={filter}
            onChange={setFilter}
            options={filterOptions}
          />

          {!isFinished && pendingIds.length > 0 && (
            <Button
              variant="ghost"
              onClick={() => simulate.openDialog(pendingIds)}
            >
              <DicesIcon />
              Simular ({pendingIds.length})
            </Button>
          )}
        </div>
      </div>

      <section className={'flex flex-col gap-3.5'}>
        <SectionHeading
          title={activeStop.title}
          count={getPlayedCountLabel(activeStop.matches)}
          muted={activeStop.matches.every(isMatchPlayed)}
        />

        <FixturesMatches
          matches={visibleMatches}
          isGroupedByLabel={isGroupedByLabel}
          myTeamId={myTeamId}
          selectedIds={selectedIds}
          onToggleSelect={isFinished ? undefined : toggle}
          onRegisterGoals={onRegisterGoals}
        />
      </section>

      <BulkSimulatePill
        count={selectedIds.size}
        onClear={clear}
        onSimulate={openBulkSimulate}
      />

      <SimulateMatchesDialog
        open={simulate.isOpen}
        onOpenChange={simulate.handleOpenChange}
        matchIds={simulate.dialogIds}
        matches={allMatches}
        isPending={simulate.isPending}
        onConfirm={simulate.confirm}
      />
    </div>
  );
};
