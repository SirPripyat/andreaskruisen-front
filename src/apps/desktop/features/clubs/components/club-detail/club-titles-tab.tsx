import { ChevronRightIcon, TrophyIcon } from 'lucide-react';
import { Link } from 'react-router';
import { SectionHeading } from '@/components';
import { Skeleton } from '@/components/ui';
import type { ClubTitle } from '@/features/season/clubs';
import { TOURNAMENT_FORMAT_SHORT_LABELS } from '@/features/season/tournaments';
import { cn, pluralize } from '@/lib';
import { EMPTY_CLASS, KICKER_CLASS, PILL_CLASS } from './club-detail-constants';

const COUNT_CLASS =
  'font-display font-extrabold text-[28px] tabular-nums leading-none';

const groupBySeason = (titles: ClubTitle[]) =>
  titles.reduce<{ seasonName: string; titles: ClubTitle[] }[]>(
    (groups, title) => {
      const group = groups.find((item) => item.seasonName === title.seasonName);
      if (group) group.titles.push(title);
      else groups.push({ seasonName: title.seasonName, titles: [title] });
      return groups;
    },
    [],
  );

const TitleCard = ({ title }: { title: ClubTitle }) => (
  <Link
    to={`/tournaments/${title.tournamentId}`}
    className={
      'flex flex-col gap-4.5 rounded-[18px] border p-5 transition-colors hover:border-border-strong hover:bg-muted/40'
    }
  >
    <span className={'flex items-center justify-between'}>
      <span
        className={
          'grid size-11 place-items-center rounded-xl bg-warning-surface text-value'
        }
      >
        <TrophyIcon className={'size-5.5'} />
      </span>
      <span className={cn(PILL_CLASS, 'bg-warning-surface text-value')}>
        {'Campeão'}
      </span>
    </span>
    <span className={'flex flex-col gap-1.5'}>
      <span
        className={
          'font-display font-extrabold text-[28px] uppercase leading-none'
        }
      >
        {title.tournamentName}
      </span>
      <span className={'font-mono text-muted-foreground text-xs'}>
        {TOURNAMENT_FORMAT_SHORT_LABELS[title.format]}
      </span>
    </span>
    <span
      className={
        'flex items-center justify-between border-t pt-3.5 text-[13px]'
      }
    >
      <span className={'text-muted-foreground'}>
        {'Temporada '}
        {title.seasonName}
      </span>
      <span
        className={'inline-flex items-center gap-1 font-semibold text-accent'}
      >
        {'Ver torneio'}
        <ChevronRightIcon className={'size-3.5'} />
      </span>
    </span>
  </Link>
);

type ClubTitlesTabProps = {
  titles: ClubTitle[];
  isPending: boolean;
};

export const ClubTitlesTab = ({ titles, isPending }: ClubTitlesTabProps) => {
  if (isPending)
    return (
      <div className={'flex flex-col gap-4'}>
        <Skeleton className={'h-30 w-full rounded-2xl'} />
        <Skeleton className={'h-52 w-full rounded-2xl'} />
      </div>
    );

  if (titles.length === 0)
    return (
      <p className={EMPTY_CLASS}>{'Este time ainda não conquistou títulos.'}</p>
    );

  const seasons = groupBySeason(titles);
  const leagues = titles.filter((title) => title.format === 'LEAGUE').length;
  const champions = titles.filter(
    (title) => title.format === 'CHAMPIONS',
  ).length;
  const cups = titles.length - leagues - champions;
  const breakdown = [
    { label: 'Ligas', value: leagues },
    { label: 'Copas', value: cups },
    { label: 'Champions', value: champions },
  ];

  return (
    <div className={'flex flex-col gap-6'}>
      <section
        aria-label={'Sala de troféus'}
        className={
          'flex flex-wrap items-center gap-x-10 gap-y-6 rounded-2xl border border-warning/35 bg-warning/5 px-7 py-6'
        }
      >
        <span
          className={
            'grid size-18 place-items-center rounded-[18px] bg-warning-surface text-value'
          }
        >
          <TrophyIcon className={'size-9'} strokeWidth={1.8} />
        </span>
        <div className={'flex flex-col gap-1.5'}>
          <span className={KICKER_CLASS}>{'Sala de troféus'}</span>
          <span className={'flex items-baseline gap-3'}>
            <span
              className={
                'font-black font-display text-[72px] text-value tabular-nums leading-[0.8]'
              }
            >
              {titles.length}
            </span>
            <span
              className={
                'font-display font-extrabold text-[28px] uppercase leading-none'
              }
            >
              {pluralize(titles.length, 'título', 'títulos')} em{' '}
              {seasons.length}{' '}
              {pluralize(seasons.length, 'temporada', 'temporadas')}
            </span>
          </span>
        </div>
        <dl className={'ml-auto flex gap-7'}>
          {breakdown.map((item) => (
            <div key={item.label} className={'flex flex-col-reverse gap-1'}>
              <dt className={'text-muted-foreground text-xs'}>{item.label}</dt>
              <dd
                className={cn(
                  COUNT_CLASS,
                  item.value === 0 && 'text-muted-foreground',
                )}
              >
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {seasons.map((season) => (
        <section key={season.seasonName} className={'flex flex-col gap-3.5'}>
          <SectionHeading
            title={`Temporada ${season.seasonName}`}
            count={season.titles.length}
          />
          <div
            className={
              'grid grid-cols-[repeat(auto-fill,minmax(min(100%,320px),1fr))] gap-4'
            }
          >
            {season.titles.map((title) => (
              <TitleCard key={title.tournamentId} title={title} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};
