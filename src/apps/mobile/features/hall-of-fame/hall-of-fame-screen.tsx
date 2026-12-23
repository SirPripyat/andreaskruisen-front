import { ListFilterIcon } from 'lucide-react';
import { SectionTitle } from '@/apps/mobile/components';
import { FilterChips, SearchInput } from '@/components';
import { Button, createSheetHandle, Skeleton } from '@/components/ui';
import { TOURNAMENT_FORMATS } from '@/features/season/tournaments';
import { cn, getErrorMessage } from '@/lib';
import { ALL_TEAMS, TournamentFormatIcon } from '@/shared/features/tournaments';
import {
  ChampionCard,
  HallOfFameEmptyState,
  MetricToggle,
  MvpWinnersList,
  PodiumCard,
  RankingList,
  TeamFilterSheet,
} from './components';
import { useMobileHallOfFameScreen } from './hooks';
import {
  HALL_OF_FAME_FORMAT_LABELS,
  HALL_OF_FAME_METRIC_CONFIG,
} from './utils';

const teamFilterHandle = createSheetHandle();

const openTeamFilter = () => teamFilterHandle.open(null);

const FORMAT_OPTIONS = TOURNAMENT_FORMATS.map((format) => ({
  value: format,
  label: (
    <>
      <TournamentFormatIcon format={format} className={'size-4'} />
      {HALL_OF_FAME_FORMAT_LABELS[format]}
    </>
  ),
}));

export const HallOfFameScreen = () => {
  const {
    format,
    changeFormat,
    metric,
    changeMetric,
    isPending,
    isError,
    error,
    leaders,
    champion,
    podium,
    ranking,
    ranks,
    maxCount,
    isFiltering,
    search,
    setSearch,
    teamFilter,
    setTeamFilter,
    teams,
    myTeamId,
  } = useMobileHallOfFameScreen();

  const config = HALL_OF_FAME_METRIC_CONFIG[metric];
  const formatLabel = HALL_OF_FAME_FORMAT_LABELS[format];
  const isTeamFiltered = teamFilter !== ALL_TEAMS;

  return (
    <>
      <TeamFilterSheet
        handle={teamFilterHandle}
        teams={teams}
        value={teamFilter}
        onChange={setTeamFilter}
      />

      <FilterChips
        size={'lg'}
        ariaLabel={'Tipo de campeonato'}
        value={format}
        onChange={changeFormat}
        options={FORMAT_OPTIONS}
        className={'-mx-4 px-4'}
      />

      <MetricToggle value={metric} onChange={changeMetric} />

      {isPending && (
        <div className={'flex flex-col gap-2.5'}>
          <Skeleton className={'h-37 w-full rounded-2xl'} />
          <div className={'grid grid-cols-2 gap-2.5'}>
            <Skeleton className={'h-32 rounded-2xl'} />
            <Skeleton className={'h-32 rounded-2xl'} />
          </div>
          <Skeleton className={'h-64 w-full rounded-2xl'} />
        </div>
      )}

      {!isPending && isError && (
        <p className={'text-center text-destructive text-sm'}>
          {getErrorMessage(error, 'Não foi possível carregar o hall da fama.')}
        </p>
      )}

      {!isPending && !isError && !champion && (
        <HallOfFameEmptyState metric={metric} formatLabel={formatLabel} />
      )}

      {!isPending && !isError && champion && (
        <>
          <ChampionCard
            leader={champion}
            metric={metric}
            formatLabel={formatLabel}
          />

          {podium.length > 0 && (
            <div className={'grid grid-cols-2 gap-2.5'}>
              {podium.map((leader) => (
                <PodiumCard
                  key={leader.player.id}
                  leader={leader}
                  rank={ranks.get(leader.player.id) ?? 0}
                  metric={metric}
                />
              ))}
            </div>
          )}

          {leaders.length > podium.length + 1 && (
            <>
              <div className={'mt-2 flex gap-2'}>
                <SearchInput
                  value={search}
                  onChange={setSearch}
                  placeholder={'Buscar jogador ou time'}
                  className={
                    'max-w-none flex-1 [&_input]:h-11 [&_input]:rounded-full [&_input]:bg-card [&_input]:text-[15px]'
                  }
                />
                <Button
                  variant={'unstyled'}
                  type={'button'}
                  aria-label={'Filtrar por time'}
                  aria-pressed={isTeamFiltered}
                  onClick={openTeamFilter}
                  className={cn(
                    'grid size-11 shrink-0 place-items-center rounded-full border transition-colors active:scale-95',
                    isTeamFiltered
                      ? 'border-foreground bg-foreground text-background'
                      : 'bg-card text-foreground',
                  )}
                >
                  <ListFilterIcon className={'size-4.5'} />
                </Button>
              </div>

              <section className={'flex flex-col gap-2.5'}>
                <SectionTitle
                  title={isFiltering ? 'Resultados' : config.title}
                  count={
                    isFiltering
                      ? `${ranking.length} de ${leaders.length}`
                      : `4º ao ${leaders.length}º`
                  }
                />

                {ranking.length === 0 ? (
                  <p className={'text-center text-muted-foreground text-sm'}>
                    {'Nenhum jogador encontrado.'}
                  </p>
                ) : (
                  <RankingList
                    leaders={ranking}
                    ranks={ranks}
                    maxCount={maxCount}
                    metric={metric}
                    myTeamId={myTeamId}
                  />
                )}
              </section>
            </>
          )}
        </>
      )}

      {!isPending && !isError && (
        <MvpWinnersList format={format} myTeamId={myTeamId} />
      )}
    </>
  );
};
