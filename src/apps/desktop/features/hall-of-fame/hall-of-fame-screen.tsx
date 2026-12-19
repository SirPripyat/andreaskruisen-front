import { ArrowLeftIcon, TrophyIcon } from 'lucide-react';
import { Link } from 'react-router';
import { FilterChips } from '@/components';
import { Button, Skeleton } from '@/components/ui';
import {
  TOURNAMENT_FORMAT_SHORT_LABELS,
  TOURNAMENT_FORMATS,
} from '@/features/season/tournaments';
import { TournamentFormatIcon } from '@/shared/features/tournaments';
import {
  CampaignsSection,
  ChampionsGallery,
  ChapterHeading,
  ErrorNote,
  FinalsTable,
  HallOfFameFeatured,
  MatchRecords,
  PlayerHighlights,
  PlayerRanking,
  TitleRankings,
} from './components';
import { useDesktopHallOfFameScreen } from './hooks';
import { HALL_OF_FAME_SECTIONS } from './utils';

const FORMAT_OPTIONS = TOURNAMENT_FORMATS.map((format) => ({
  value: format,
  label: (
    <>
      <TournamentFormatIcon format={format} className={'size-4'} />
      {TOURNAMENT_FORMAT_SHORT_LABELS[format]}
    </>
  ),
}));

const EmptyState = ({ formatLabel }: { formatLabel: string }) => (
  <section
    className={
      'flex flex-col items-start gap-4.5 rounded-3xl border-[1.5px] border-border-strong border-dashed bg-background/40 p-12'
    }
  >
    <span
      className={
        'grid size-22 place-items-center rounded-full bg-warning-surface text-value'
      }
    >
      <TrophyIcon className={'size-11'} strokeWidth={1.5} />
    </span>
    <h2
      className={'font-black font-display text-[44px] uppercase leading-[0.95]'}
    >
      {'Nenhuma edição encerrada'}
    </h2>
    <p className={'max-w-105 text-base text-muted-foreground leading-normal'}>
      {`O hall da fama de ${formatLabel} começa a contar quando o primeiro torneio desse formato for encerrado nesta temporada.`}
    </p>
  </section>
);

export const HallOfFameScreen = () => {
  const {
    kicker,
    format,
    setFormat,
    formatLabel,
    hasKnockout,
    meId,
    myTeamId,
    champions,
    titles,
    players,
    records,
    campaigns,
    leaders,
    hasEditions,
  } = useDesktopHallOfFameScreen();

  return (
    <>
      <header className={'flex flex-wrap items-end justify-between gap-4'}>
        <div className={'flex flex-col gap-2'}>
          <span
            className={
              'min-h-4 font-mono font-semibold text-[11px] text-muted-foreground uppercase tracking-[0.12em]'
            }
          >
            {kicker}
          </span>
          <h1
            className={
              'font-black font-display text-[56px] uppercase leading-[0.9]'
            }
          >
            {'Hall da Fama'}
          </h1>
        </div>

        <Button
          variant={'outline'}
          className={'h-10 px-3.5'}
          render={<Link to={'/tournaments'} />}
          nativeButton={false}
        >
          <ArrowLeftIcon />
          {'Torneios'}
        </Button>
      </header>

      <div className={'flex flex-wrap items-center justify-between gap-3'}>
        <FilterChips
          size={'lg'}
          wrap={true}
          ariaLabel={'Tipo de campeonato'}
          value={format}
          onChange={setFormat}
          options={FORMAT_OPTIONS}
        />

        {hasEditions && (
          <nav
            aria-label={'Seções do hall da fama'}
            className={'flex flex-wrap gap-0.5'}
          >
            {HALL_OF_FAME_SECTIONS.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={
                  'inline-flex h-10 items-center rounded-[10px] px-3 font-semibold text-[13px] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground'
                }
              >
                {section.label}
              </a>
            ))}
          </nav>
        )}
      </div>

      {champions.isPending ? (
        <div className={'flex flex-col gap-6'}>
          <Skeleton className={'h-80 w-full rounded-2xl'} />
          <Skeleton className={'h-64 w-full rounded-2xl'} />
        </div>
      ) : champions.isError ? (
        <ErrorNote>{'Não foi possível carregar o hall da fama.'}</ErrorNote>
      ) : !hasEditions ? (
        <EmptyState formatLabel={formatLabel} />
      ) : (
        <>
          <HallOfFameFeatured
            champions={champions.data}
            titles={titles.data}
            campaigns={campaigns.data}
            formatLabel={formatLabel}
            hasKnockout={hasKnockout}
            meId={meId}
          />

          <ChapterHeading
            id={'hof-titulos'}
            number={'01'}
            kicker={'Quem levantou a taça'}
            title={'Títulos e donos'}
          />
          <ChampionsGallery champions={champions.data} titles={titles.data} />
          <TitleRankings
            titles={titles.data}
            isPending={titles.isPending}
            isError={titles.isError}
            hasKnockout={hasKnockout}
            meId={meId}
          />

          <ChapterHeading
            id={'hof-jogadores'}
            number={'02'}
            kicker={'Somando todas as edições'}
            title={'Jogadores'}
          />
          <PlayerRanking
            key={format}
            hallOfFame={leaders.data}
            players={players.data}
            isPending={leaders.isPending || players.isPending}
            myTeamId={myTeamId}
          />
          <PlayerHighlights
            players={players.data}
            isPending={players.isPending}
            isError={players.isError}
            hasKnockout={hasKnockout}
            myTeamId={myTeamId}
          />

          <ChapterHeading
            id={'hof-partidas'}
            number={'03'}
            kicker={'Jogos que ficaram na história'}
            title={'Partidas e recordes'}
          />
          <MatchRecords
            records={records.data}
            isPending={records.isPending}
            isError={records.isError}
            hasKnockout={hasKnockout}
            meId={meId}
          />
          {hasKnockout && (
            <FinalsTable champions={champions.data} meId={meId} />
          )}

          <ChapterHeading
            id={'hof-times'}
            number={'04'}
            kicker={'Campanhas e aproveitamento'}
            title={'Times e donos'}
          />
          <CampaignsSection
            campaigns={campaigns.data}
            isPending={campaigns.isPending}
            isError={campaigns.isError}
            meId={meId}
          />
        </>
      )}
    </>
  );
};
