import { DicesIcon } from 'lucide-react';
import { SectionTitle } from '@/apps/mobile/components';
import { FilterChips } from '@/components';
import { Button, Skeleton } from '@/components/ui';
import {
  getPlayedCountLabel,
  getShortPhaseName,
  isMatchPlayed,
  type MatchListItem,
  type Tournament,
} from '@/features/season/tournaments';
import {
  SimulateMatchesDialog,
  useFixturesTab,
} from '@/shared/features/tournaments';
import { DetailMatchCard } from '../detail-match-card';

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

  if (isPending)
    return (
      <div className={'flex flex-col gap-2.5'}>
        <Skeleton className={'h-8 w-56 rounded-full'} />
        <Skeleton className={'h-28 w-full rounded-2xl'} />
        <Skeleton className={'h-28 w-full rounded-2xl'} />
      </div>
    );

  if (!activeStop)
    return (
      <p className={'text-center text-muted-foreground text-sm'}>
        {'Nenhum jogo gerado ainda.'}
      </p>
    );

  const isSingleTable =
    tournament.format === 'LEAGUE' || tournament.format === 'CHAMPIONS';

  const getTag = (match: MatchListItem) => {
    if (!activeStop.isGroup) return getShortPhaseName(activeStop.title);
    if (!isSingleTable && match.groupLabel) return `Grupo ${match.groupLabel}`;
    return undefined;
  };

  return (
    <div className={'flex flex-col gap-6'}>
      <div className={'flex flex-col gap-2.5'}>
        {stops.length > 1 && (
          <FilterChips
            ariaLabel={'Rodada'}
            value={activeStop.key}
            onChange={setActiveStopKey}
            options={stops.map((stop) => ({
              value: stop.key,
              label: (
                <>
                  {stop.chipLabel}
                  <span className={'font-mono text-[10.5px] opacity-70'}>
                    {getPlayedCountLabel(stop.matches)}
                  </span>
                </>
              ),
            }))}
            className={'-mx-4 px-4'}
          />
        )}

        <div className={'flex items-center justify-between gap-2'}>
          <FilterChips
            ariaLabel={'Filtrar jogos'}
            value={filter}
            onChange={setFilter}
            options={filterOptions}
          />

          {pendingIds.length > 0 && (
            <Button
              variant={'unstyled'}
              type={'button'}
              onClick={() => simulate.openDialog(pendingIds)}
              className={
                'inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border border-border-strong px-3 font-semibold text-xs active:bg-muted'
              }
            >
              <DicesIcon className={'size-3.5'} />
              {`Simular (${pendingIds.length})`}
            </Button>
          )}
        </div>
      </div>

      {visibleMatches.length === 0 ? (
        <p className={'text-center text-muted-foreground text-sm'}>
          {'Nenhum jogo neste filtro.'}
        </p>
      ) : (
        <section className={'flex flex-col gap-2.5'}>
          <SectionTitle
            title={activeStop.title}
            count={getPlayedCountLabel(activeStop.matches)}
            muted={activeStop.matches.every(isMatchPlayed)}
          />

          {visibleMatches.map((match) => (
            <DetailMatchCard
              key={match.id}
              match={match}
              tag={getTag(match)}
              isKnockout={!activeStop.isGroup}
              isFinal={activeStop.isFinal}
              onRegisterGoals={onRegisterGoals}
            />
          ))}
        </section>
      )}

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
