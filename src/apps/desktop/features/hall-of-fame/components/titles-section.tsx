import { TrophyIcon } from 'lucide-react';
import { SectionHeading, TeamCrest } from '@/components';
import { Skeleton } from '@/components/ui';
import type {
  HallOfFameChampionEdition,
  HallOfFameTitles,
  TitleCount,
} from '@/features/season/hall-of-fame';
import { cn, formatDate } from '@/lib';
import {
  formatPenaltiesFor,
  formatScoreFor,
  getCompetitionRanks,
  getOwnerLabel,
  getStreakLabel,
  getStreakTitle,
  KICKER_CLASS,
} from '../utils';
import {
  EmptyNote,
  ErrorNote,
  getCellClass,
  getRankClass,
  HallTable,
  InitialsAvatar,
  MineBadge,
} from './hall-primitives';

const titleSignature = (row: TitleCount) =>
  `${row.titles}|${row.runnerUps}|${row.semifinals}`;

const CountCell = ({
  value,
  isMine,
  highlight,
}: {
  value: number;
  isMine: boolean;
  highlight?: boolean;
}) => (
  <td
    className={cn(
      getCellClass(isMine),
      'text-right tabular-nums',
      value === 0 && 'text-muted-foreground',
      highlight && value > 0 && 'font-bold text-value',
    )}
  >
    {value === 0 ? '—' : value}
  </td>
);

// Liga não tem semifinal: a coluna some.
const getTitleColumns = (subject: string, hasKnockout: boolean) => [
  { label: '#', className: 'w-14 text-center' },
  { label: subject },
  { label: 'Títulos', className: 'w-24 text-right' },
  { label: 'Vices', className: 'w-24 text-right' },
  ...(hasKnockout ? [{ label: 'Semis', className: 'w-24 text-right' }] : []),
];

type ChampionCardProps = {
  edition: HallOfFameChampionEdition;
  streakLabel?: string;
};

// Mesmo cartão de torneio encerrado da tela de Torneios: faixa dourada do
// campeão no rodapé.
const ChampionCard = ({ edition, streakLabel }: ChampionCardProps) => {
  const { tournament, champion, runnerUp, final } = edition;
  const score = final && champion && formatScoreFor(final, champion.team.id);
  const penalties =
    final && champion && formatPenaltiesFor(final, champion.team.id);

  return (
    <article
      className={'flex flex-col overflow-hidden rounded-2xl border bg-card'}
    >
      <div className={'flex items-center gap-3.5 px-4.5 pt-4.5 pb-3.5'}>
        <span
          className={
            'grid size-12 shrink-0 place-items-center rounded-xl bg-warning-surface text-value'
          }
        >
          <TrophyIcon className={'size-5.5'} />
        </span>
        <div className={'flex min-w-0 flex-1 flex-col gap-0.5'}>
          <span className={'truncate font-semibold text-[17px] leading-tight'}>
            {tournament.name}
          </span>
          <span className={'truncate font-mono text-muted-foreground text-xs'}>
            {`Encerrado em ${formatDate(tournament.finishedAt)}`}
          </span>
        </div>
        {streakLabel && (
          <span
            className={
              'inline-flex h-6.5 shrink-0 items-center rounded-full bg-warning-surface px-2.5 font-semibold text-value text-xs'
            }
          >
            {streakLabel}
          </span>
        )}
      </div>

      {runnerUp && (
        <div
          className={
            'flex items-center justify-between gap-2 px-4.5 pb-4 text-[13px]'
          }
        >
          <span className={'min-w-0 truncate text-muted-foreground'}>
            {score ? 'Final vs ' : 'Vice: '}
            <span className={'font-semibold text-foreground'}>
              {runnerUp.team.name}
            </span>
            {` (${getOwnerLabel(runnerUp)})`}
          </span>
          {score && (
            <span className={'shrink-0 font-mono font-semibold'}>
              {penalties ? `${score} (${penalties} pên.)` : score}
            </span>
          )}
        </div>
      )}

      <div
        className={
          'mt-auto flex items-center gap-3 border-t bg-warning-surface/60 px-4.5 py-2.5'
        }
      >
        {champion ? (
          <>
            <TeamCrest
              size={'md'}
              crestUrl={champion.team.crestUrl}
              className={'p-1'}
            />
            <div className={'flex min-w-0 flex-1 flex-col'}>
              <span
                className={
                  'font-mono font-semibold text-[10px] text-value uppercase tracking-wider'
                }
              >
                {'Campeão'}
              </span>
              <span className={'truncate font-semibold text-sm'}>
                {champion.team.name}
                <span className={'font-normal text-muted-foreground'}>
                  {` · ${getOwnerLabel(champion)}`}
                </span>
              </span>
            </div>
            <TrophyIcon className={'size-5 shrink-0 text-value'} />
          </>
        ) : (
          <span className={'text-muted-foreground text-sm'}>
            {'Campeão não definido'}
          </span>
        )}
      </div>
    </article>
  );
};

type ChampionsGalleryProps = {
  champions: HallOfFameChampionEdition[];
  titles?: HallOfFameTitles;
};

export const ChampionsGallery = ({
  champions,
  titles,
}: ChampionsGalleryProps) => {
  // Bi/Tri no cartão da edição que fechou aquele trecho da sequência.
  const streakLabelById = new Map(
    (titles?.streaks ?? []).flatMap((streak) =>
      streak.tournaments
        .slice(1)
        .map(
          (tournament, index) =>
            [tournament.id, getStreakLabel(index + 2)] as const,
        ),
    ),
  );

  return (
    <section className={'flex flex-col gap-3.5'}>
      <SectionHeading
        as={'h3'}
        title={'Galeria de campeões'}
        count={`${champions.length}`}
      />
      <div
        className={
          'grid grid-cols-[repeat(auto-fill,minmax(min(100%,340px),1fr))] gap-4'
        }
      >
        {champions.map((edition) => (
          <ChampionCard
            key={edition.tournament.id}
            edition={edition}
            streakLabel={streakLabelById.get(edition.tournament.id)}
          />
        ))}
      </div>
    </section>
  );
};

type TitleRankingsProps = {
  titles?: HallOfFameTitles;
  isPending: boolean;
  isError: boolean;
  hasKnockout: boolean;
  meId?: string;
};

export const TitleRankings = ({
  titles,
  isPending,
  isError,
  hasKnockout,
  meId,
}: TitleRankingsProps) => {
  if (isPending)
    return (
      <div className={'grid grid-cols-2 gap-4'}>
        <Skeleton className={'h-72 rounded-2xl'} />
        <Skeleton className={'h-72 rounded-2xl'} />
      </div>
    );

  if (isError || !titles)
    return <ErrorNote>{'Não foi possível carregar os títulos.'}</ErrorNote>;

  const ownerRanks = getCompetitionRanks(titles.byOwner, titleSignature);
  const teamRanks = getCompetitionRanks(titles.byTeam, titleSignature);
  const podiumLabel = hasKnockout ? 'uma semifinal' : 'o pódio';

  return (
    <>
      <div
        className={
          'grid grid-cols-[repeat(auto-fit,minmax(min(100%,520px),1fr))] items-start gap-4'
        }
      >
        <section className={'flex min-w-0 flex-col gap-3.5'}>
          <SectionHeading
            as={'h3'}
            title={'Ranking por dono'}
            count={hasKnockout ? 'títulos, vices e semis' : 'títulos e vices'}
          />
          {titles.byOwner.length === 0 ? (
            <EmptyNote>{`Nenhum dono chegou a ${podiumLabel} ainda.`}</EmptyNote>
          ) : (
            <HallTable columns={getTitleColumns('Dono', hasKnockout)}>
              {titles.byOwner.map((row, index) => {
                const isMine = row.owner.id === meId;
                const rank = ownerRanks[index];

                return (
                  <tr key={row.owner.id} className={'hover:bg-muted/30'}>
                    <td
                      className={cn(getCellClass(isMine), getRankClass(rank))}
                    >
                      {rank}
                    </td>
                    <th
                      scope={'row'}
                      className={cn(
                        getCellClass(isMine),
                        'text-left font-semibold',
                      )}
                    >
                      <span className={'flex items-center gap-2.5'}>
                        <InitialsAvatar
                          name={row.owner.name}
                          className={cn(rank === 1 && 'border-2 border-value')}
                        />
                        {row.owner.name}
                        {isMine && <MineBadge />}
                      </span>
                    </th>
                    <CountCell
                      value={row.titles}
                      isMine={isMine}
                      highlight={true}
                    />
                    <CountCell value={row.runnerUps} isMine={isMine} />
                    {hasKnockout && (
                      <CountCell value={row.semifinals} isMine={isMine} />
                    )}
                  </tr>
                );
              })}
            </HallTable>
          )}
        </section>

        <section className={'flex min-w-0 flex-col gap-3.5'}>
          <SectionHeading
            as={'h3'}
            title={'Ranking por clube'}
            count={'inclui times da CPU'}
          />
          {titles.byTeam.length === 0 ? (
            <EmptyNote>
              {`Nenhum clube chegou a ${podiumLabel} ainda.`}
            </EmptyNote>
          ) : (
            <HallTable columns={getTitleColumns('Clube', hasKnockout)}>
              {titles.byTeam.map((row, index) => {
                const isMine = !!meId && row.owner?.id === meId;
                const rank = teamRanks[index];

                return (
                  <tr key={row.team.id} className={'hover:bg-muted/30'}>
                    <td
                      className={cn(getCellClass(isMine), getRankClass(rank))}
                    >
                      {rank}
                    </td>
                    <th
                      scope={'row'}
                      className={cn(
                        getCellClass(isMine),
                        'text-left font-semibold',
                      )}
                    >
                      <span className={'flex items-center gap-2.5'}>
                        <TeamCrest
                          size={'md'}
                          crestUrl={row.team.crestUrl}
                          className={'rounded-[10px] bg-muted p-1'}
                        />
                        <span className={'flex min-w-0 flex-col'}>
                          <span className={'truncate'}>{row.team.name}</span>
                          <span
                            className={
                              'font-normal text-muted-foreground text-xs'
                            }
                          >
                            {getOwnerLabel(row)}
                          </span>
                        </span>
                      </span>
                    </th>
                    <CountCell
                      value={row.titles}
                      isMine={isMine}
                      highlight={true}
                    />
                    <CountCell value={row.runnerUps} isMine={isMine} />
                    {hasKnockout && (
                      <CountCell value={row.semifinals} isMine={isMine} />
                    )}
                  </tr>
                );
              })}
            </HallTable>
          )}
        </section>
      </div>

      <section className={'flex flex-col gap-3.5'}>
        <SectionHeading
          as={'h3'}
          title={'Bicampeões e sequências'}
          count={'quem defendeu o título'}
        />
        {titles.streaks.length === 0 ? (
          <EmptyNote>{'Nenhum campeão defendeu o título ainda.'}</EmptyNote>
        ) : (
          <ul
            className={
              'grid grid-cols-[repeat(auto-fill,minmax(min(100%,340px),1fr))] gap-4'
            }
          >
            {titles.streaks.map((streak) => (
              <li
                key={`${streak.team.id}-${streak.tournaments[0]?.id}`}
                className={
                  'flex flex-col gap-4 rounded-2xl border border-value/45 bg-warning-surface/40 p-5'
                }
              >
                <div className={'flex items-center gap-3.5'}>
                  <TeamCrest
                    size={'lg'}
                    crestUrl={streak.team.crestUrl}
                    className={'rounded-[10px] bg-muted p-1'}
                  />
                  <div className={'flex min-w-0 flex-1 flex-col gap-0.5'}>
                    <span className={cn(KICKER_CLASS, 'text-value')}>
                      {getStreakTitle(streak.length)}
                    </span>
                    <span className={'truncate font-semibold text-[17px]'}>
                      {streak.team.name}
                    </span>
                    <span className={'text-muted-foreground text-xs'}>
                      {getOwnerLabel(streak)}
                    </span>
                  </div>
                  <span
                    className={
                      'font-black font-display text-5xl text-value leading-none'
                    }
                  >
                    {streak.length}
                  </span>
                </div>
                <ol className={'flex flex-wrap items-center gap-2'}>
                  {streak.tournaments.map((tournament, index) => (
                    <li
                      key={tournament.id}
                      className={'flex items-center gap-2'}
                    >
                      {index > 0 && (
                        <span
                          aria-hidden={true}
                          className={'h-px w-4 bg-border-strong'}
                        />
                      )}
                      <span
                        className={
                          'inline-flex h-7 items-center gap-1.5 rounded-full bg-warning-surface px-2.5 font-semibold text-value text-xs'
                        }
                      >
                        <TrophyIcon className={'size-3.5'} />
                        {tournament.name}
                      </span>
                    </li>
                  ))}
                </ol>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
};
